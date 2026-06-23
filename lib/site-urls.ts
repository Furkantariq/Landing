export type ShowcaseVenue = {
  slug: string;
  name: string;
};

export type SiteLinks = {
  guestAppOrigin: string;
  partnerApplyUrl: string;
  staffLoginUrl: string | null;
  showcaseVenues: ShowcaseVenue[];
};

function trimOrigin(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  return value.replace(/\/$/, "");
}

/** Guest app origin for demo / partner links. */
export function readGuestAppOrigin(): string {
  return (
    trimOrigin(process.env.NEXT_PUBLIC_GUEST_APP_ORIGIN) ??
    trimOrigin(process.env.APP_URL) ??
    trimOrigin(process.env.NEXT_PUBLIC_APP_URL) ??
    "http://localhost:3000"
  );
}

export function readStaffAdminLoginUrl(): string | null {
  const origin = trimOrigin(process.env.NEXT_PUBLIC_STAFF_ADMIN_ORIGIN);
  if (!origin) return null;
  return `${origin}/admin/login`;
}

/** `slug:Name,other-slug:Other Name` */
export function readShowcaseVenues(): ShowcaseVenue[] {
  const raw = process.env.NEXT_PUBLIC_SHOWCASE_VENUES?.trim();
  if (!raw) return [];

  return raw
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const colon = entry.indexOf(":");
      if (colon === -1) {
        return { slug: entry, name: entry.replace(/-/g, " ") };
      }
      return {
        slug: entry.slice(0, colon).trim(),
        name: entry.slice(colon + 1).trim(),
      };
    })
    .filter((v) => v.slug.length > 0 && v.name.length > 0);
}

export function readSiteLinks(): SiteLinks {
  const guestAppOrigin = readGuestAppOrigin();
  return {
    guestAppOrigin,
    partnerApplyUrl: `${guestAppOrigin}/partner/apply`,
    staffLoginUrl: readStaffAdminLoginUrl(),
    showcaseVenues: readShowcaseVenues(),
  };
}

export function guestTableLinksUrl(origin: string, slug: string): string {
  return `${origin}/r/${slug}/table-links`;
}
