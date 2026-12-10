# Deep Bench

![Deep Bench game card](game-card.png)

**Deep Bench** is a web trivia game about the NBA. Any correct answer scores, but rarer answers score more. Name LeBron and you hit a layup. Name Kenyon Martin and you hit a logo shot.

**Play it:** https://claude.ai/artifact/SGxVaVBD5uU669i9APHNbp

## How to play

- Each day there are 7 prompts, and everyone gets the same set. Practice rounds give you a random 7 as often as you like.
- You have a 24-second shot clock to give one answer per prompt.
- A correct answer scores 10 to 100 points depending on how rare it is, and it appears as a shot on a half-court chart:

| Tier | Est. share of players giving that answer | Points |
|---|---|---|
| Layup | over 13% | 10 to 28 |
| Mid-range | 3% to 13% | 29 to 48 |
| Three | 0.75% to 3% | 49 to 70 |
| Logo shot | under 0.75% | 71 to 100 |

- A wrong answer is an **air ball** and running out of time is a **shot clock violation**. Both score 0.
- At the end you can copy your score as a short emoji line to share.

## Answer checking

Answers don't have to be typed exactly. The game accepts:

- Accents left off and different capitalization (`jokic` matches Nikola Jokić)
- Small typos (`lebrom james`, `cooper flag`)
- Nicknames and old names (`Shaq`, `SGA`, `Metta World Peace`, `Sonics`)
- Last names on their own when only one answer has that last name. When it's ambiguous (`Malone`), the game asks for a first name and doesn't use up your shot.

## Files

| File | What it is |
|---|---|
| `index.html` | The game (HTML, CSS and JavaScript, no build step) |
| `data.js` | All 15 prompts with their accepted answers, aliases and rarity estimates |
| `PROMPTS.md` | The full prompt list with every answer, tier and point value |
| `game-card.png` / `game-card.svg` | The game card |
| `tools/make-prompts.js` | Rebuilds `PROMPTS.md` from `data.js` (`node tools/make-prompts.js`) |

To run it locally, open `index.html` in a browser.

## Data

The facts were gathered from NBA.com, ESPN and other sports news coverage. They are locked through the **2025-26 NBA season** (Knicks champions, Jalen Brunson Finals MVP, Shai Gilgeous-Alexander MVP) and the **2026 draft** (AJ Dybantsa #1). Stats that keep changing during a season, like career points, are counted as of the end of 2025-26.

The rarity percentages are estimates of how often players would think of each answer. They don't come from real play data. A next step would be to record players' answers and compute rarity from them.

## Adding a prompt

Add an entry to `data.js`:

```js
{
  id: "unique-id", kind: "player",          // or "team"
  q: "Name a ...",
  note: "Optional clarification shown under the prompt.",
  answers: `
Full Name|estimated pct|alias;alias
...`
}
```

Then run `node tools/make-prompts.js` to update the prompt list.
