// formatAddresses.test.ts
import { formatAddresses } from "./utils";
describe("formatAddresses", () => {
    const runCases = [
        {
            addresses: [
                {
                    kind: "external",
                    username: "mario",
                    domain: "plumberbros.com",
                },
                {
                    kind: "internal",
                    firstName: "princess",
                    lastName: "peach",
                },
            ],
            expected: `mario@plumberbros.com, princess.peach@support.ai`,
        },
        {
            addresses: [
                {
                    kind: "external",
                    username: "luigi",
                    domain: "plumberbros.com",
                },
                {
                    kind: "internal",
                    firstName: "toad",
                    lastName: "stool",
                },
            ],
            expected: `luigi@plumberbros.com, toad.stool@support.ai`,
        },
    ];
    const submitCases = runCases.concat([
        {
            addresses: [
                {
                    kind: "internal",
                    firstName: "donkey",
                    lastName: "kong",
                },
                {
                    kind: "internal",
                    firstName: "rosalina",
                    lastName: "luma",
                },
            ],
            expected: `donkey.kong@support.ai, rosalina.luma@support.ai`,
        },
        {
            addresses: [
                {
                    kind: "external",
                    username: "bowser",
                    domain: "koopas.com",
                },
                {
                    kind: "external",
                    username: "wario",
                    domain: "warioware.com",
                },
            ],
            expected: `bowser@koopas.com, wario@warioware.com`,
        },
    ]);
    const withSubmit = false; // đổi thành true nếu bạn muốn chạy submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { addresses, expected } = tc;
        it(`Test ${i}: formatAddresses([...])`, () => {
            const result = formatAddresses(addresses);
            console.log("Inputs:");
            addresses.forEach((address, idx) => {
                console.log(`Address #${idx}`);
                console.log("  - kind:", address.kind);
                if (address.kind === "internal") {
                    console.log("  - firstName:", address.firstName);
                    console.log("  - lastName:", address.lastName);
                }
                if (address.kind === "external") {
                    console.log("  - username:", address.username);
                    console.log("  - domain:", address.domain);
                }
            });
            console.log("Expected:");
            console.log(expected);
            console.log("");
            console.log("Actual:");
            console.log(result);
            expect(result).toBe(expected);
        });
        console.log("---------------------------------");
    });
    it("Default scenario check: handles empty or only generic addresses", () => {
        const result = formatAddresses([]);
        expect(typeof result).toBe("string");
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - testCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map