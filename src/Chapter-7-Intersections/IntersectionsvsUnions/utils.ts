export type SupportAgent = {
  id: number;
  role: "agent";
  assignedTickets: number;
};

export type EndUser = {
  id: number;
  role: "customer";
  submittedTickets: number;
};

// don't touch above this line

// ?

export type SupportAdmin = {
  id: number;
  role: "admin";
  assignedTickets: number;
};

export type SupportAgentUser = SupportAgent | EndUser | SupportAdmin;

export function getTicketCount(user: SupportAgentUser): number {
  if (user.role === "agent") {
    return user.assignedTickets;
  } else if (user.role === "admin") {
    return user.assignedTickets;
  }
  return user.submittedTickets;
}
