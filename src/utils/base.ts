const envBase = typeof process !== 'undefined' ? process.env?.ASTRO_BASE : undefined;
const viteBase = import.meta.env?.BASE_URL;
const rawBase =
  (viteBase && viteBase !== '/' ? viteBase : undefined) ||
  envBase ||
  viteBase ||
  '/';

export const BASE_PATH = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

/** Prefix a root-relative path with `basePrefix` (defaults to the configured Astro `base`). */
export function withBase(path: string, basePrefix: string = BASE_PATH): string {
  const prefix = basePrefix === '/' ? '' : basePrefix.replace(/\/$/, '');
  if (!path) return prefix || '/';
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  if (prefix && (path === prefix || path.startsWith(`${prefix}/`))) return path;
  return `${prefix}${path}`;
}
