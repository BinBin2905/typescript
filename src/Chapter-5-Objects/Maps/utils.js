export function getFileLength(files, filename) {
    return new TextEncoder().encode(files.get(filename)).length;
}
//# sourceMappingURL=utils.js.map