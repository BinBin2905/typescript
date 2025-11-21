export function getTicketInfo(id: number | string): string {
  // ?
  if (typeof id === "string") id = parseInt(id.split("-")[1], 10);
  return `Processing ticket: ${id}`;
}
