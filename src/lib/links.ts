/** Hosts that keep a followed link (my own products). Every other external link is nofollow. */
const followedHosts = ["growthhasten.com"];

/** `rel` for an external link: nofollow unless it points at a followed host. */
export function externalRel(href: string): string {
  let host = "";
  try {
    host = new URL(href).hostname;
  } catch {
    // Not an absolute URL: treat as external and unfollowed.
  }
  const followed = followedHosts.some(
    (h) => host === h || host.endsWith(`.${h}`),
  );
  return followed ? "noopener noreferrer" : "nofollow noopener noreferrer";
}
