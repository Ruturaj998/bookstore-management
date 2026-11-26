export const coverTypes = "image/jpeg,image/png,image/webp";
export const coverHelp = "Choose a JPEG, PNG, or WebP cover up to 256 KB.";

export function readCover(file: File): Promise<string> {
  if (!coverTypes.split(",").includes(file.type) || !file.size || file.size > 262144) {
    return Promise.reject(new Error(coverHelp));
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read the cover file."));
    reader.readAsDataURL(file);
  });
}
