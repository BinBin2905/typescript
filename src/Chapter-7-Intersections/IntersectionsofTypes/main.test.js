describe("SupportBot, TextBot, and VoiceBot", () => {
    const runCases = [
        {
            botType: "TextBot",
            bot: {
                id: "123",
                name: "Text Bot Bill",
                status: "online",
                language: "en",
                messageLog: ["Hello", "How can I help you?"],
                sendMessage: (message) => {
                    return `Sending message: ${message}`;
                },
            },
        },
    ];
    const submitCases = runCases.concat([
        {
            botType: "VoiceBot",
            bot: {
                id: "123",
                name: "Voice Bot Sydney",
                status: "online",
                language: "en",
                callLog: ["555-555-5555", "555-456-7890"],
                phoneNumber: "123-456-7890",
                dialNumber: (phoneNumber) => {
                    return `Dialing: ${phoneNumber}`;
                },
            },
        },
    ]);
    // ❗ Tự bật hoặc tắt test nâng cao
    const withSubmit = false;
    const testCases = withSubmit ? submitCases : runCases;
    for (let i = 0; i < testCases.length; i++) {
        const test = testCases[i];
        if (test.botType === "TextBot") {
            it(`Has valid TextBot`, () => {
                const bot = test.bot;
                console.log("Starting Bot:");
                console.log("Name:  ", bot.name);
                console.log("Status:", bot.status);
                console.log(bot.sendMessage("Hello"));
                expect(bot.status).toBe("online");
                expect(typeof bot.sendMessage).toBe("function");
            });
        }
        if (test.botType === "VoiceBot") {
            it(`Has valid VoiceBot`, () => {
                const bot = test.bot;
                console.log("Starting Bot:");
                console.log("Name:  ", bot.name);
                console.log("Status:", bot.status);
                console.log(bot.dialNumber("Hello"));
                expect(bot.status).toBe("online");
                expect(typeof bot.dialNumber).toBe("function");
            });
        }
        console.log();
    }
    it(`TextBot intersects SupportBot`, () => {
    });
    it(`VoiceBot intersects SupportBot`, () => {
    });
    const numSkipped = submitCases.length - testCases.length;
    if (!withSubmit && numSkipped > 0) {
        console.log(`- Skip: ${numSkipped} test case(s) for submit`);
    }
});
export {};
//# sourceMappingURL=main.test.js.map