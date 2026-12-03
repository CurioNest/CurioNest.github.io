const PRODUCTION_WORKER_URL = 'https://curionest.sandip-c90.workers.dev';

/**
 * Resolves `/api/...` paths cleanly for both environments:
 * - Local Vite dev (`npm run dev`): uses relative `/api/...` via Vite's local proxy -> port 8787
 * - GitHub Pages (`curionest.github.io` or VITE_API_BASE): calls the Cloudflare Worker backend directly
 */
export function getApiBase(): string {
  const envBase = (import.meta.env.VITE_API_BASE || '').trim().replace(/\/+$/, '');
  if (envBase) return envBase;

  if (typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io')) {
    return PRODUCTION_WORKER_URL;
  }
  return '';
}

export function apiUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const base = getApiBase();
  return base ? `${base}${cleanPath}` : cleanPath;
}
