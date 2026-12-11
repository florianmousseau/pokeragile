import { describe, expect, it } from "vitest";
import {
  chunkLines,
  jsonLength,
  resultMarkdown,
  storiesCsv,
  storiesMarkdown,
  withCredit,
} from "./export.ts";
import { DE, EN, ES, FR, PT } from "./i18n/all";
import type { RoomState } from "./useRoom.svelte";

const stories = [
  { title: 'Login, with "SSO"', estimate: "5" },
  { title: '=HYPERLINK("x")', estimate: "" },
  { title: "A | B", estimate: "8" },
];

describe("storiesCsv", () => {
  it("quotes commas and quotes, and defuses formulas", () => {
    expect(storiesCsv(stories, ["Story", "Estimate"])).toBe(
      'Story,Estimate\r\n"Login, with ""SSO""",5\r\n"\'=HYPERLINK(""x"")",\r\nA | B,8\r\n',
    );
  });
});

describe("storiesMarkdown", () => {
  it("escapes pipes and marks a missing estimate", () => {
    expect(storiesMarkdown(stories, ["Story", "Estimate"])).toBe(
      '| Story | Estimate |\n| --- | --- |\n| Login, with "SSO" | 5 |\n| =HYPERLINK("x") | - |\n| A \\| B | 8 |\n',
    );
  });
});

describe("stories that came from a ticket", () => {
  const tickets = [
    { key: "PAY-12", url: "https://acme.atlassian.net/browse/PAY-12", title: "Refund", estimate: "5" },
    { key: "=1+1", url: "https://acme.example/a(b)|c", title: "Odd", estimate: "" },
    { key: "NOLINK", title: "Bare key", estimate: "3" },
    { title: "No ticket", estimate: "8" },
  ];
  it("opens the CSV row with the key and closes it with the link", () => {
    expect(storiesCsv(tickets, ["Story", "Estimate"], ["Clé", "Lien"])).toBe(
      "Clé,Story,Estimate,Lien\r\n" +
        "PAY-12,Refund,5,https://acme.atlassian.net/browse/PAY-12\r\n" +
        "'=1+1,Odd,,https://acme.example/a(b)|c\r\n" +
        "NOLINK,Bare key,3,\r\n" +
        ",No ticket,8,\r\n",
    );
  });
  it("links the key before the title in Markdown, the table kept whole", () => {
    expect(storiesMarkdown(tickets, ["Story", "Estimate"])).toBe(
      "| Story | Estimate |\n| --- | --- |\n" +
        "| [PAY-12](https://acme.atlassian.net/browse/PAY-12) Refund | 5 |\n" +
        "| [=1+1](https://acme.example/a%28b%29%7Cc) Odd | - |\n" +
        "| NOLINK Bare key | 3 |\n" +
        "| No ticket | 8 |\n",
    );
  });
  it("does not link an address that is not https", () => {
    expect(storiesMarkdown([{ key: "X", url: "javascript:alert(1)", title: "t", estimate: "1" }], ["S", "E"]))
      .toBe("| S | E |\n| --- | --- |\n| X t | 1 |\n");
  });
});

describe("chunkLines", () => {
  it("keeps whole lines under the byte limit", () => {
    const chunks = chunkLines("aaaa\nbbbb\ncccc", 9);
    expect(chunks).toEqual(["aaaa\nbbbb", "cccc"]);
  });
  it("counts multi-byte characters as bytes", () => {
    expect(chunkLines("éé\néé", 5)).toEqual(["éé", "éé"]);
  });
  it("measures the serialized frame when asked, escapes included", () => {
    const quoted = '"\\"\\"\\"';
    expect(chunkLines(`${quoted}\n${quoted}`, 20)).toHaveLength(1);
    expect(chunkLines(`${quoted}\n${quoted}`, 20, jsonLength)).toHaveLength(2);
  });
  it("drops an empty paste", () => {
    expect(chunkLines("\n  \n", 100)).toEqual([]);
  });
});

describe("resultMarkdown", () => {
  const player = (name: string, vote: string, extra: object = {}) => ({
    id: name,
    name,
    vote,
    observer: false,
    ...extra,
  });
  const round = (over: Partial<RoomState> = {}): RoomState => ({
    id: "abc",
    cards: ["3", "5", "8"],
    state: "revealed",
    round: 2,
    results: {
      avg: "5.5",
      median: "5",
      min: "3",
      max: "8",
      dist: { "5": 2, "3": 1, "8": 1 },
    },
    players: [
      player("Alice", "5"),
      player("Bob", "3"),
      player("Chloé", "5"),
      player("Dan", "8"),
    ],
    activity: [],
    host: "Alice",
    locked: false,
    timerEnd: 0,
    ...over,
  });

  it("gives each card, then the average, the median and the agreement of a round with no story list", () => {
    expect(resultMarkdown(round(), EN, "en")).toBe(
      [
        "| Name | Vote |",
        "| --- | --- |",
        "| Alice | 5 |",
        "| Bob | 3 |",
        "| Chloé | 5 |",
        "| Dan | 8 |",
        "",
        "- Average 5.5",
        "- Median 5",
        "- Agreement 50%",
        "",
      ].join("\n"),
    );
  });

  it("marks an AI participant and quotes its reason", () => {
    const md = resultMarkdown(
      round({
        players: [
          player("Alice", "5"),
          player("Claude", "8", {
            ai: true,
            reason: "Touches auth | and\nthe data model.",
          }),
        ],
      }),
      EN,
      "en",
    );
    expect(md).toContain("| Claude (AI) | 8 |");
    expect(md).toContain(
      "> **Claude (AI)** Touches auth \\| and the data model.",
    );
    expect(md).not.toContain("Alice (AI)");
  });

  it("leaves observers out and shows a participant who did not vote", () => {
    const md = resultMarkdown(
      round({
        players: [
          player("Alice", "5"),
          player("Bob", ""),
          { ...player("Eve", ""), observer: true },
        ],
      }),
      EN,
      "en",
    );
    expect(md).toContain("| Bob | - |");
    expect(md).not.toContain("Eve");
  });

  it("keeps the card of a voter who turned observer after the reveal", () => {
    const results = {
      ...round().results!,
      votes: [
        { id: "Alice", name: "Alice", vote: "5" },
        { id: "Eve", name: "Eve", vote: "8" },
      ],
    };
    const md = resultMarkdown(
      round({
        results,
        players: [player("Alice", "5"), { ...player("Eve", ""), observer: true }],
      }),
      EN,
      "en",
    );
    expect(md).toContain("| Alice | 5 |");
    expect(md).toContain("| Eve | 8 |");
  });

  it("gives no average for a deck that has none, as the room does", () => {
    const md = resultMarkdown(
      round({
        results: {
          avg: "N/A",
          median: "",
          min: "N/A",
          max: "N/A",
          dist: { M: 2, L: 1 },
        },
      }),
      EN,
      "en",
    );
    expect(md).not.toContain("Average");
    expect(md).not.toContain("Median");
    expect(md).toContain("- Agreement 67%");
  });

  it("opens on the story list with its estimates, then the votes on the story on the table", () => {
    const md = resultMarkdown(
      round({
        stories: [
          { title: "Login page", estimate: "5" },
          { title: "CSV | export", estimate: "" },
        ],
        current: 1,
      }),
      EN,
      "en",
    );
    expect(md).toBe(
      [
        "| Story | Estimate |",
        "| --- | --- |",
        "| Login page | 5 |",
        "| CSV \\| export | - |",
        "",
        "Story on the table: **CSV \\| export**",
        "",
        "| Name | Vote |",
        "| --- | --- |",
        "| Alice | 5 |",
        "| Bob | 3 |",
        "| Chloé | 5 |",
        "| Dan | 8 |",
        "",
        "- Average 5.5",
        "- Median 5",
        "- Agreement 50%",
        "",
      ].join("\n"),
    );
  });

  it("writes the figures the way the reader language does", () => {
    const md = resultMarkdown(round(), FR, "fr");
    expect(md).toContain("- Moyenne 5,5");
    expect(md).toContain("- Accord 50 %");
    expect(md).toContain("| Nom | Vote |");
  });
});

describe("withCredit", () => {
  const md = "| Name | Vote |\n| --- | --- |\n| Alice | 5 |\n";

  it("closes the copied text with the PokerAgile line", () => {
    expect(withCredit(md, EN.results.credit)).toBe(
      `${md}\nEstimated with PokerAgile: https://pokeragile.com\n`,
    );
  });

  it("adds nothing when the person turned the line off", () => {
    expect(withCredit(md, null)).toBe(md);
  });

  it("names the site in the five languages, each with its address", () => {
    const lines = [FR, EN, ES, DE, PT].map((t) => t.results.credit);
    expect(new Set(lines).size).toBe(5);
    for (const line of lines)
      expect(line).toMatch(/PokerAgile.*: https:\/\/pokeragile\.com$/);
  });

  it("solders the French colon with a no-break space, never an ordinary one", () => {
    expect(FR.results.credit).toBe(
      "Estimé avec PokerAgile : https://pokeragile.com",
    );
    expect(FR.results.credit).not.toContain(" :");
  });
});

describe("storiesMarkdown keeps a title inert", () => {
  it("escapes links, images, tags and a backslash before a pipe", () => {
    const table = storiesMarkdown(
      [{ title: String.raw`![x](y) [a](b) <b> c\|d`, estimate: "3" }] as never,
      ["Story", "Estimate"],
    );
    expect(table).toContain(String.raw`!\[x\](y) \[a\](b) &lt;b> c\\\|d`);
  });
});
