import {
  getReviewMethod,
  ChannelTag,
  SentimentTag,
  TicketMetadata,
} from "./utils";

type Expect<T extends true> = T;
type Extends<T, U> = T extends U ? true : false;

describe("getReviewMethod", () => {
  const runCases: [TicketMetadata, "manual_review" | "auto_process"][] = [
    [
      {
        sentiment: { type: "positive", score: 0.9, flagged: false },
        channel: {
          type: "chat",
          verified: true,
          receivedAt: "2025-03-24T12:00:00Z",
        },
      },
      "auto_process",
    ],
    [
      {
        sentiment: { type: "negative", score: 0.3, flagged: true },
        channel: {
          type: "email",
          verified: true,
          receivedAt: "2025-03-24T12:00:00Z",
        },
      },
      "manual_review",
    ],
    [
      {
        sentiment: { type: "neutral", score: 0.6, flagged: false },
        channel: {
          type: "phone",
          verified: true,
          receivedAt: "2025-03-24T12:00:00Z",
        },
      },
      "manual_review",
    ],
  ];

  const submitCases = runCases.concat([
    [
      {
        sentiment: { type: "positive", score: 0.85, flagged: false },
        channel: {
          type: "email",
          verified: false,
          receivedAt: "2025-03-24T12:00:00Z",
        },
      },
      "manual_review",
    ],
  ]);

  // ❗ Tự bật/tắt test nâng cao
  const withSubmit = false;

  const testCases = withSubmit ? submitCases : runCases;

  // -------------------------------
  // Type-level tests
  // -------------------------------

  it("Should take TicketMetadata type", () => {
    type ParamType = Parameters<typeof getReviewMethod>[0];
    type TestTicketMetadata = Expect<Extends<ParamType, TicketMetadata>>;
  });

  it("Should return ReviewMethod type", () => {
    type MetaReturnType = ReturnType<typeof getReviewMethod>;
    type TestReviewMethod = Expect<
      Extends<MetaReturnType, "manual_review" | "auto_process">
    >;
  });

  it("Should properly nest Sentiment and Channel", () => {
    type Assert<T extends true> = T;
    type IsValid = TicketMetadata extends {
      sentiment: SentimentTag;
      channel: ChannelTag;
    }
      ? true
      : false;

    type _Check = Assert<IsValid>;
  });

  console.log();

  // -------------------------------
  // Runtime tests
  // -------------------------------

  for (let i = 0; i < testCases.length; i++) {
    const [input, expected] = testCases[i]!;

    console.log(`Sentiment: ${input.sentiment.type}`);
    console.log(`Flagged:   ${input.sentiment.flagged}`);
    console.log(`Channel:   ${input.channel.type}`);
    console.log(`Verified:  ${input.channel.verified}`);
    console.log(`Expected:  ${expected}`);

    it(`Returns "${expected}" for sentiment: ${input.sentiment.type} and channel: ${input.channel.type}`, () => {
      const result = getReviewMethod(input);
      expect(result).toBe(expected);
    });

    console.log();
  }

  // -------------------------------
  // Skip logging
  // -------------------------------

  const numSkipped = submitCases.length - testCases.length;
  if (!withSubmit && numSkipped > 0) {
    console.log(`- Skip: ${numSkipped} test case(s) for submit`);
  }
});
