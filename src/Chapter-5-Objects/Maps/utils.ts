export function getFileLength(files: Map<string, string>, filename: string) {
  return new TextEncoder().encode(files.get(filename)).length;
}
