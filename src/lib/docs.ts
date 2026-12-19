export function docPath(id: string) {
  return id === "index" ? "/docs" : `/docs/${id}`;
}
