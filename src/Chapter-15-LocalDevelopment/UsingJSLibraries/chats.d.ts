export declare module "./chats.js" {
  interface Chat {
    message: string;
    time: string;
  }
  export function log(chats: Chat[]): string;
  export const chats: Chat[];
}
