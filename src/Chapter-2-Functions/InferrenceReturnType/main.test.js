import { combinePrompts } from "./utils";
describe("combinePrompts", () => {
    const runCases = [
        {
            systemPrompt: "You are a helpful assistant",
            userPrompt: "How do I reset my password?",
            expected: "You are a helpful assistant\nHow do I reset my password?",
        },
        {
            systemPrompt: "You are a billing specialist",
            userPrompt: "Why was my card charged twice?",
            expected: "You are a billing specialist\nWhy was my card charged twice?",
        },
    ];
    const submitCases = runCases.concat([
        {
            systemPrompt: "You are a technical support agent",
            userPrompt: "The app crashes when I try to log in",
            expected: "You are a technical support agent\nThe app crashes when I try to log in",
        },
        {
            systemPrompt: "You are an account specialist",
            userPrompt: "I need to change my email address",
            expected: "You are an account specialist\nI need to change my email address",
        },
    ]);
    // Nếu bạn có điều kiện `withSubmit`, bạn có thể bật nó hoặc dùng biến boolean
    const withSubmit = false; // hoặc true nếu bạn muốn chạy submitCases
    const testCases = withSubmit ? submitCases : runCases;
    testCases.forEach((tc, i) => {
        const { systemPrompt, userPrompt, expected } = tc;
        it(`Test ${i}: combinePrompts("${systemPrompt}", "${userPrompt}")`, () => {
            const result = combinePrompts(systemPrompt, userPrompt);
            expect(result).toBe(expected);
        });
    });
    if (!withSubmit) {
        const numSkipped = submitCases.length - runCases.length;
        if (numSkipped > 0) {
            console.log(`- Skip: ${numSkipped} test case(s) for submit`);
        }
    }
});
//# sourceMappingURL=main.test.js.map