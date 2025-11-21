import { SmartReplyBot, CanReply, CanSummarize, CanAct } from "./utils";

type Expect<T extends true> = T;
type Extends<T, U> = T extends U ? true : false;

// ===========================================================
// TYPE TESTS
// ===========================================================

describe("SmartReplyBot extends", () => {
  it("Should extend CanReply", () => {
    type Test = Expect<Extends<SmartReplyBot, CanReply>>;
  });

  it("Should extend CanSummarize", () => {
    type Test = Expect<Extends<SmartReplyBot, CanSummarize>>;
  });

  it("Should extend CanAct", () => {
    type Test = Expect<Extends<SmartReplyBot, CanAct>>;
  });
});

console.log();

// ===========================================================
// RUNTIME TESTS
// ===========================================================

describe("SmartReplyBot", () => {
  const runCases: [
    SmartReplyBot,
    { reply: string; summary: string; shutdown: string }
  ][] = [
    [
      {
        name: "EchoBot",
        status: "online",
        reply: (text) => `Echo: ${text}`,
        summarize: (lines) => `Summary: ${lines.join(" / ")}`,
        takeAction: (action) => console.log(`Action: ${action}`),
        shutdown: () => "Shutting down EchoBot...",
      },
      {
        reply: "Echo: Hello!",
        summary: "Summary: Hi / I need help",
        shutdown: "Shutting down EchoBot...",
      },
    ],
    [
      {
        name: "HelperBot",
        status: "starting",
        reply: (text) => `You said: ${text}`,
        summarize: (lines) => `Summary: ${lines.length} messages`,
        takeAction: (action) => console.log(`Executing ${action}`),
        shutdown: () => "Goodbye from HelperBot.",
      },
      {
        reply: "You said: Hello!",
        summary: "Summary: 2 messages",
        shutdown: "Goodbye from HelperBot.",
      },
    ],
  ];

  const submitCases: typeof runCases = [
    [
      {
        name: "TaskerBot",
        status: "offline",
        reply: (text) => `Text received: ${text}`,
        summarize: (lines) => lines.reverse().join(" | "),
        takeAction: (action) => console.log(`TASK: ${action}`),
        shutdown: () => "TaskerBot is now offline.",
      },
      {
        reply: "Text received: Hello!",
        summary: "I need help | Hi",
        shutdown: "TaskerBot is now offline.",
      },
    ],
  ];

  // Jest: tự define
  const withSubmit = false;

  const testCases = withSubmit ? runCases.concat(submitCases) : runCases;

  for (let i = 0; i < testCases.length; i++) {
    const [bot, expected] = testCases[i]!;

    console.log(`Bot Name:         ${bot.name}`);
    console.log(`Bot Status:       ${bot.status}`);
    console.log(`Expected Reply:   ${expected.reply}`);
    console.log(`Expected Summary: ${expected.summary}`);
    console.log(`Expected Shutdown Message: ${expected.shutdown}`);

    it(`Return reply: ${expected.reply}`, () => {
      const result = bot.reply("Hello!");
      expect(result).toBe(expected.reply);
    });

    it(`Returns summary: ${expected.summary}`, () => {
      const result = bot.summarize(["Hi", "I need help"]);
      expect(result).toBe(expected.summary);
    });

    it(`Returns shutdown message: ${expected.shutdown}`, () => {
      const result = bot.shutdown();
      expect(result).toBe(expected.shutdown);
    });

    console.log();
  }

  const numSkipped = submitCases.length - testCases.length;
  if (!withSubmit && numSkipped > 0) {
    console.log(`- Skip: ${numSkipped} test case(s) for submit`);
  }
});
