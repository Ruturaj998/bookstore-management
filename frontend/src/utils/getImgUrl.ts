const covers = import.meta.glob<string>("../assets/books/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

export function getImgUrl(name: string) {
  return covers["../assets/books/" + name] ?? covers["../assets/books/book-1.png"];
}
