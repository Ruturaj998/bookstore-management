export const isPreview = import.meta.env.DEV &&
  (!import.meta.env["VITE_API_KEY"] || import.meta.env["VITE_API_KEY"] === "preview-only");

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}
