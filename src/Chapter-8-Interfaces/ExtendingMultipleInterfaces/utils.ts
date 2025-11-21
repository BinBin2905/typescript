export interface CanReply {
  reply(text: string): string;
}

export interface CanSummarize {
  summarize(conversation: string[]): string;
}

export interface CanAct {
  takeAction(action: string): void;
}

// don't touch above this line

// ?
export interface SmartReplyBot extends CanReply, CanAct, CanSummarize {
  name: string;
  status: "online" | "offline" | "starting";
  shutdown(): string;
}
