/** Only same-site paths, so ?next= can't bounce people off-site. */
export const safeNext = (next: string | null | undefined) =>
  next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
