"use client";

import { useEffect, useRef } from "react";
import type { RealtimeEventPayload, RealtimeTopic } from "@/lib/realtime";

type SubscriberEntry = {
  topics: Set<RealtimeTopic>;
  callback: (event?: RealtimeEventPayload) => void;
};

const subscribers = new Set<SubscriberEntry>();

let eventSource: EventSource | null = null;
let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
let fallbackInterval: ReturnType<typeof setInterval> | null = null;
let reconnectAttempt = 0;
let hasEverOpened = false;
let lastVisibilitySync = 0;
let windowListenersAttached = false;

function notifySubscribers(topics?: readonly RealtimeTopic[], event?: RealtimeEventPayload) {
  for (const entry of subscribers) {
    if (!topics || topics.some((topic) => entry.topics.has(topic))) {
      try {
        entry.callback(event);
      } catch {
        // Ignore subscriber errors
      }
    }
  }
}

function stopFallbackPolling() {
  if (fallbackInterval) {
    clearInterval(fallbackInterval);
    fallbackInterval = null;
  }
}

function startFallbackPolling() {
  if (fallbackInterval || typeof window === "undefined") return;
  fallbackInterval = setInterval(() => {
    if (document.visibilityState === "visible" && subscribers.size > 0) {
      notifySubscribers();
    }
  }, 15000);
}

function handleVisibilityOrFocus() {
  if (typeof document !== "undefined" && document.visibilityState !== "visible") {
    return;
  }
  const now = Date.now();
  if (now - lastVisibilitySync < 2500) return;
  lastVisibilitySync = now;
  notifySubscribers();
}

function attachWindowListeners() {
  if (windowListenersAttached || typeof window === "undefined") return;
  windowListenersAttached = true;
  window.addEventListener("focus", handleVisibilityOrFocus);
  document.addEventListener("visibilitychange", handleVisibilityOrFocus);
}

function detachWindowListeners() {
  if (!windowListenersAttached || typeof window === "undefined") return;
  windowListenersAttached = false;
  window.removeEventListener("focus", handleVisibilityOrFocus);
  document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
}

function connectEventSource() {
  if (typeof window === "undefined" || typeof EventSource === "undefined") {
    startFallbackPolling();
    return;
  }
  if (eventSource || subscribers.size === 0) return;

  const source = new EventSource("/api/events");
  eventSource = source;

  source.onopen = () => {
    const wasReconnect = hasEverOpened;
    hasEverOpened = true;
    reconnectAttempt = 0;
    stopFallbackPolling();
    if (wasReconnect) {
      notifySubscribers();
    }
  };

  source.addEventListener("update", (rawEvent) => {
    try {
      const message = rawEvent as MessageEvent<string>;
      const payload = JSON.parse(message.data) as RealtimeEventPayload;
      if (Array.isArray(payload?.topics) && payload.topics.length > 0) {
        notifySubscribers(payload.topics, payload);
      }
    } catch {
      notifySubscribers();
    }
  });

  source.onerror = () => {
    source.close();
    if (eventSource === source) {
      eventSource = null;
    }

    if (subscribers.size === 0) return;

    startFallbackPolling();

    if (!reconnectTimer) {
      const delay = Math.min(10000, 1500 * Math.max(1, 2 ** reconnectAttempt));
      reconnectAttempt += 1;
      reconnectTimer = setTimeout(() => {
        reconnectTimer = null;
        if (subscribers.size > 0) {
          connectEventSource();
        }
      }, delay);
    }
  };
}

function disconnectIfUnused() {
  if (subscribers.size > 0) return;
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
  stopFallbackPolling();
  if (eventSource) {
    eventSource.close();
    eventSource = null;
  }
  detachWindowListeners();
}

export function subscribeLiveUpdates(
  topics: RealtimeTopic | readonly RealtimeTopic[],
  callback: (event?: RealtimeEventPayload) => void
): () => void {
  const topicList: readonly RealtimeTopic[] =
    typeof topics === "string" ? [topics] : topics;
  const entry: SubscriberEntry = {
    topics: new Set(topicList),
    callback,
  };

  subscribers.add(entry);
  attachWindowListeners();
  connectEventSource();

  return () => {
    subscribers.delete(entry);
    disconnectIfUnused();
  };
}

export function useLiveUpdates(
  topics: RealtimeTopic | readonly RealtimeTopic[],
  onUpdate: () => void,
  options?: { enabled?: boolean; debounceMs?: number }
) {
  const enabled = options?.enabled ?? true;
  const debounceMs = options?.debounceMs ?? 150;
  const callbackRef = useRef(onUpdate);
  const topicsKey = typeof topics === "string" ? topics : topics.join(",");

  useEffect(() => {
    callbackRef.current = onUpdate;
  }, [onUpdate]);

  useEffect(() => {
    if (!enabled || !topicsKey) return;

    let timer: ReturnType<typeof setTimeout> | null = null;
    const topicList = topicsKey.split(",").filter(Boolean) as RealtimeTopic[];

    const unsubscribe = subscribeLiveUpdates(topicList, () => {
      if (debounceMs <= 0) {
        callbackRef.current();
        return;
      }
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        callbackRef.current();
      }, debounceMs);
    });

    return () => {
      if (timer) clearTimeout(timer);
      unsubscribe();
    };
  }, [enabled, topicsKey, debounceMs]);
}
