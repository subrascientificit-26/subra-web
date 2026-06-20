import { FaFolder } from "react-icons/fa";

export function RowIndexCell({ index }: { index: number }) {
  return (
    <span className="font-mono text-xs font-bold text-slate-500">{index}</span>
  );
}

export function IdCell({ id }: { id: number | string }) {
  return (
    <span className="font-mono text-xs font-bold text-slate-500">#{id}</span>
  );
}

export function ImageCell({
  src,
  alt = "",
  size = "md",
}: {
  src?: string | null;
  alt?: string;
  size?: "sm" | "md";
}) {
  const dimensions = size === "sm" ? "h-9 w-9" : "h-10 w-10";

  return (
    <div
      className={`relative ${dimensions} overflow-hidden rounded-xl border border-slate-800 bg-slate-950 flex items-center justify-center`}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <FaFolder className="text-slate-700" size={14} />
      )}
    </div>
  );
}

export function DescriptionCell({ text }: { text?: string | null }) {
  return (
    <span className="line-clamp-2 text-xs leading-relaxed text-slate-400">
      {text?.trim() || "—"}
    </span>
  );
}

export function BadgeCell({
  label,
  tone = "blue",
}: {
  label: string;
  tone?: "blue" | "indigo" | "green";
}) {
  const tones = {
    blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    indigo: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
    green: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  };

  return (
    <span
      className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${tones[tone]}`}
    >
      {label}
    </span>
  );
}
