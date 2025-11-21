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
export type SupportAdmin = {
    id: number;
    role: "admin";
    assignedTickets: number;
};
export type SupportAgentUser = SupportAgent | EndUser | SupportAdmin;
export declare function getTicketCount(user: SupportAgentUser): number;
//# sourceMappingURL=utils.d.ts.map