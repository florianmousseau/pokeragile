/*
 * The pages state the seat limit the server enforces, never an unlimited room.
 */
import { expect, it } from "vitest";
import { readFileSync } from "node:fs";

const maxSeats = Number(
  /const MaxSeats = (\d+)/.exec(
    readFileSync("../backend/internal/room/room.go", "utf8"),
  )?.[1],
);

const pages = [
  "scrum-poker",
  "fr/scrum-poker",
  "de/scrum-poker",
  "es/scrum-poker",
  "pt/scrum-poker",
].map((route) => readFileSync(`src/routes/${route}/+page.svelte`, "utf8"));

it("states the seat limit of a room on every scrum-poker page", () => {
  expect(maxSeats).toBe(50);
  for (const page of pages)
    expect(page).toMatch(
      new RegExp(
        `${maxSeats}(?:&nbsp;| )(?:seats|places|Plätze|plazas|lugares)`,
      ),
    );
});

it("says how many seats a full room has, in the five languages", () => {
  for (const lang of ["en", "fr", "de", "es", "pt"]) {
    const words = readFileSync(`src/lib/i18n/${lang}.ts`, "utf8");
    expect(/ full: '([^']+)'/.exec(words)?.[1], lang).toContain(` ${maxSeats} `);
  }
});

it("claims no unlimited room anywhere", () => {
  const unlimited =
    /no cap on the number of participants|keine Obergrenze für Teilnehmende|ni de limite de participants|ni límite de participantes|nem limite de participantes|pas de limite de participants|aucune limite technique/;
  for (const page of pages) expect(page).not.toMatch(unlimited);
  expect(
    readFileSync("src/routes/fr/comparatif-outils/+page.svelte", "utf8"),
  ).not.toMatch(unlimited);
});
