export function isLiveProject(liveUrl: string): boolean {
  return liveUrl.trim().length > 0;
}

/**
 * Human-friendly address shown in the browser chrome of live project cards
 * and in the preview modal header.
 */
export function getLiveAddress(liveUrl: string): string {
  try {
    const url = new URL(liveUrl);
    const path = url.pathname === "/" ? "" : url.pathname.replace(/\/+$/, "");

    return `${url.host}${path}`;
  } catch {
    return liveUrl;
  }
}
