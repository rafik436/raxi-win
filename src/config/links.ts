export interface PortalLinks {
  registrationUrl: string;
  loginUrl: string;
}

/**
 * Default editable portal URLs.
 * Update these values directly in code, or edit them live from the
 * top-right menu drawer (changes persist in browser storage).
 */
export const DEFAULT_PORTAL_LINKS: PortalLinks = {
  registrationUrl: 'https://raxi22.info/#/register?invitationCode=707102258344',
  loginUrl: 'https://raxi22.info/#/register?invitationCode=707102258344',
};

const STORAGE_KEY = 'raxi_win_portal_links_v2';

export function validatePortalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function loadPortalLinks(): PortalLinks {
  if (typeof window === 'undefined') {
    return DEFAULT_PORTAL_LINKS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PORTAL_LINKS;
    }
    const parsed = JSON.parse(raw) as Partial<PortalLinks>;
    const validReg =
      typeof parsed.registrationUrl === 'string'
        ? validatePortalUrl(parsed.registrationUrl)
        : null;
    const validLogin =
      typeof parsed.loginUrl === 'string'
        ? validatePortalUrl(parsed.loginUrl)
        : null;

    return {
      registrationUrl: validReg ?? DEFAULT_PORTAL_LINKS.registrationUrl,
      loginUrl: validLogin ?? DEFAULT_PORTAL_LINKS.loginUrl,
    };
  } catch {
    return DEFAULT_PORTAL_LINKS;
  }
}

export function savePortalLinks(links: PortalLinks): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
}

export function resetPortalLinks(): PortalLinks {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return DEFAULT_PORTAL_LINKS;
}
