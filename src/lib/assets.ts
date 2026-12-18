export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '/Portfolio';

export function assetPath(path: string): string {
  if (/^https?:\/\//.test(path) || path.startsWith('data:')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (BASE_PATH && normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}
