export type Ticket = readonly [number, string, boolean, boolean];

// don't touch above this line

export function resolveTicket(ticket: Ticket) {
  ticket = [ticket[0], ticket[1], ticket[2], true] as Ticket;
  return ticket;
}
