const BASE_PATH = process.env.NODE_ENV === 'production' ? '/josev001-portfolio' : '';

/**
 * Prefixes static public assets with the repository basePath in production builds
 * so images load seamlessly on both local `npm run dev` and GitHub Pages.
 */
export function assetPath(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
