type ImageAttachment = {
    fileSize: number;
    width: number;
    height: number;
};
type DocumentAttachment = {
    fileSize: number;
    numPages: number;
};
type FileAttachment = {
    fileSize: number;
};
export type Attachment = ImageAttachment | DocumentAttachment | FileAttachment;
export declare function processAttachment(attachment: Attachment): string;
export {};
//# sourceMappingURL=utils.d.ts.map