/**
 * Prefix for files in /public. Empty for a normal deployment.
 * NEXT_PUBLIC_BASE_PATH handles sub-path hosting; NEXT_PUBLIC_ASSET_BASE="."
 * makes every asset relative for hosts that serve the export from an unknown path.
 */
const base = process.env.NEXT_PUBLIC_ASSET_BASE ?? process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => (path.startsWith("/") ? `${base}${path}` : path);
