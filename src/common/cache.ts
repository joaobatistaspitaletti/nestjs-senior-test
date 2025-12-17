const globalCache = new Map<string, any>();

export async function getFromCache(
  key: string,
  loader: () => Promise<any>,
) {
  if (!globalCache.has(key)) {
    globalCache.set(key, loader());
  }
  return globalCache.get(key);
}