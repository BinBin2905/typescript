import { processAttachment } from "./utils";
describe("processAttachment", () => {
    const runCases = [
        {
            attachment: {
                fileSize: 2404,
                width: 1280,
                height: 1024,
            },
            expected: "Attached image, size: 2404, dimensions: 1280x1024",
        },
        {
            attachment: {
                fileSize: 5342,
                numPages: 10,
            },
            expected: "Attached document, size: 5342, pages: 10",
        },
    ];
    const submitCases = runCases.concat([
        {
            attachment: {
                fileSize: 777,
            },
            expected: "Attached file, size: 777",
        },
    ]);
    // ❗ Jest không có withSubmit – tự định nghĩa
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const { attachment, expected } = testCases[i];
        // Identify type for logging
        const messageType = "content" in attachment
            ? "TextMessage"
            : "imageUrl" in attachment
                ? "ImageMessage"
                : "FileMessage";
        it(`Test ${i + 1}: ${messageType}`, () => {
            const actual = processAttachment(attachment);
            expect(actual).toBe(expected);
        });
    }
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
//# sourceMappingURL=main.test.js.map