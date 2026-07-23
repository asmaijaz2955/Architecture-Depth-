/**
 * A thin stand-in for a real network layer. Feature packages call through
 * this instead of hitting `fetch` directly, so there's one seam to swap in
 * a real backend later without touching every screen.
 */
function delay<T>(value: T, ms = 200): Promise<T> {
  return new Promise(resolve => setTimeout(() => resolve(value), ms));
}

export const apiClient = {
  get<T>(_path: string, mockData: T): Promise<T> {
    return delay(mockData);
  },
};
