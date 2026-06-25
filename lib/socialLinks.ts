const SOCIAL_LINKS_KEY = "social.links";

export type SocialLink = {
  id: string;
  label: string;
  link: string;
  icon: string;
};

export function createSocialLinkId(): string {
  return `social-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function parseSocialLinks(raw: string | undefined | null): SocialLink[] {
  if (!raw?.trim()) return [];

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];

    return parsed
      .map((item) => {
        if (!item || typeof item !== "object") return null;
        const entry = item as Partial<SocialLink>;
        const link = entry.link?.trim() ?? "";
        const icon = entry.icon?.trim() ?? "";
        const label = entry.label?.trim() ?? "";
        const id = entry.id?.trim() ?? createSocialLinkId();

        if (!link) return null;

        return { id, label: label || "Social link", link, icon };
      })
      .filter((item): item is SocialLink => item !== null);
  } catch {
    return [];
  }
}

export function serializeSocialLinks(links: SocialLink[]): string {
  return JSON.stringify(
    links
      .map((link) => ({
        id: link.id,
        label: link.label.trim(),
        link: link.link.trim(),
        icon: link.icon.trim(),
      }))
      .filter((link) => link.link)
  );
}

const LEGACY_SOCIAL_ENTRIES = [
  { key: "social.linkedin_url", label: "LinkedIn", icon: "linkedin" },
  { key: "social.facebook_url", label: "Facebook", icon: "facebook" },
  { key: "social.twitter_url", label: "Twitter", icon: "twitter" },
  { key: "social.youtube_url", label: "YouTube", icon: "youtube" },
] as const;

export function resolveSocialLinks(map: Record<string, string>): SocialLink[] {
  const stored = parseSocialLinks(map[SOCIAL_LINKS_KEY]);
  if (stored.length > 0) return stored;

  return LEGACY_SOCIAL_ENTRIES.flatMap((entry) => {
    const link = map[entry.key]?.trim() ?? "";
    if (!link) return [];

    return [
      {
        id: entry.icon,
        label: entry.label,
        link,
        icon: entry.icon,
      },
    ];
  });
}
