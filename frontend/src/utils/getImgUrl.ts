const covers = import.meta.glob<string>("../assets/books/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

export function getImgUrl(name: string) {
  if (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(name)) return name;
  return covers["../assets/books/" + name] ?? covers["../assets/books/book-1.png"];
}
