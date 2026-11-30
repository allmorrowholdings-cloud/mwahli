// Only internal application paths are accepted here; Next Link handles its own basePath.
export const BASE_PATH = '/aRed';
export function appPath(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\')) throw new Error('Invalid application path');
  return path === BASE_PATH || path.startsWith(BASE_PATH + '/') || path.startsWith(BASE_PATH + '?') ? path : BASE_PATH + path;
}
