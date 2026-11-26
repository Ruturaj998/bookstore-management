export default function getBaseUrl() {
  return (import.meta.env["VITE_API_URL"] ?? (import.meta.env.DEV ? "http://localhost:5000" : "")).trim().replace(/\/+$/, "");
}
