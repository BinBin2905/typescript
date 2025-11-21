export function processAttachment(attachment) {
    // ?
    if ("width" in attachment)
        return `Attached image, size: ${attachment.fileSize}, dimensions: ${attachment.width}x${attachment.height}`;
    else if ("numPages" in attachment)
        return `Attached document, size: ${attachment.fileSize}, pages: ${attachment.numPages}`;
    else
        return `Attached file, size: ${attachment.fileSize}`;
}
//# sourceMappingURL=utils.js.map