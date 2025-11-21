// getFileLength.test.ts
import { getFileLength } from "./utils";
describe("getFileLength", () => {
    const runCases = [
        {
            files: new Map([
                ["treasure.txt", "He left it all in One Piece"],
                ["ships_log.txt", "Weather: sunny"],
            ]),
            filename: "ships_log.txt",
            expected: 14,
        },
        {
            files: new Map([
                ["treasure.txt", "He left it all in One Piece"],
                ["ships_log.txt", "Weather: sunny"],
                ["flags.txt", "🏴‍☠️, 🏴‍☠️, 🏴‍☠️"],
            ]),
            filename: "flags.txt",
            expected: 43,
        },
    ];
    const submitCases = runCases.concat([
        {
            files: new Map(),
            filename: "luffy.csv",
            expected: 0,
        },
        {
            files: new Map([
                ["map.txt", "---->X"],
                ["ships_log.txt", "Weather: stormy"],
            ]),
            filename: "strawhat.pdf",
            expected: 0,
        },
        {
            files: new Map([
                ["mainline_pass.pdf", "Permission granted"],
                ["cargo_manifest.txt", "coconuts"],
            ]),
            filename: "cargo_manifest.txt",
            expected: 8,
        },
    ]);
    const withSubmit = false; // đặt true nếu bạn muốn chạy tất cả submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { files, filename, expected } = tc;
        it(`Test ${i}: getFileLength(files, "${filename}")`, () => {
            console.log("Inputs:");
            console.log("- Filename:", filename);
            console.log("- Files contents:");
            for (const [name, contents] of files) {
                console.log(`  - ${name}: "${contents}"`);
            }
            const actual = getFileLength(files, filename);
            console.log("Expected:", expected);
            console.log("Actual:  ", actual);
            expect(actual).toBe(expected);
        });
        console.log("---------------------------------");
    });
    it("Type check / fallback behaviour placeholder", () => {
        const result = getFileLength(new Map(), "anyfile.txt");
        expect(typeof result).toBe("number");
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map