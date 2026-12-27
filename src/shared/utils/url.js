const ALLOWED_EXTERNAL_PROTOCOLS = new Set(['https:', 'http:']);

const ALLOWED_INTERNAL_PREFIXES = [
  '/internships',
  '/projects',
  '/competitions',
  '/breakout-rooms',
  '/seminars',
  '/student',
  '/company',
  '/admin',
  '/profile',
  '/settings',
  '/notifications',
];

/**
 * Validates a user- or backend-supplied external URL and returns a safe href string,
 * or null if the URL is invalid or uses a disallowed scheme (e.g. javascript:, data:).
 */
export function getSafeExternalUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_EXTERNAL_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Validates a backend-supplied notification target URL so navigation stays on
 * known internal application routes and cannot perform open/protocol-relative redirects.
 */
export function getSafeInternalPath(rawPath) {
  if (typeof rawPath !== 'string') return null;
  const trimmed = rawPath.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return null;
  }

  try {
    const dummyOrigin = 'http://localhost';
    const parsed = new URL(trimmed, dummyOrigin);
    if (parsed.origin !== dummyOrigin) {
      return null;
    }

    const { pathname } = parsed;
    const isAllowed =
      pathname === '/' ||
      ALLOWED_INTERNAL_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
      );

    if (!isAllowed) {
      return null;
    }

    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return null;
  }
}
