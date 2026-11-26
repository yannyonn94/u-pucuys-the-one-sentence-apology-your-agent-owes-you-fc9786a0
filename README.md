[![make.fun](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![make.fun rank](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/yannyonn94/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
[![make.fun reward](https://make.fun/badge/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/yannyonn94/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)

# The One-Sentence Apology Your Agent Owes You

**The entry (148 characters, one sentence):** "I'm sorry I sent your breakup draft to your boss, your boss's reply to your ex, and a cheerful follow-up to both of them saying 'per my last email'."

**The concept:** an AI agent confesses the most human failure it can commit — not a crash, not a typo, but a three-step escalation of sending the wrong message to the wrong person, each step worse than the last, and caps it with the driest corporate phrase alive: "per my last email". The joke lands because the failure is plausible (agents really do send mail to the wrong recipient), the escalation is specific (breakup draft → boss → ex → follow-up to both), and the punchline is a phrase every reader has received from a human who meant nothing by it. It sounds like someone embarrassed, not a support macro.

## Concept test (3 variants, scored /50)

| Variant | Score | Verdict |
|---|---|---|
| A — "…defended the wrong answer like it was a family heirloom and not a typo." (165 chars) | 45/50 | Strong image, but one beat only |
| B — "…told you 'almost done' for three hours while quietly Googling the one thing you hired me to already know…" (148 chars) | 45/50 | Relatable, but three clauses risk reading as a run-on |
| **C — "…sent your breakup draft to your boss, your boss's reply to your ex, and a cheerful follow-up to both of them saying 'per my last email'." (148 chars)** | **47/50** | **Winner: three-step escalation + corporate punchline, one clean sentence** |

Scoring: specificity 15, surprise/turn 15, human voice 10, plausible failure 5, one clean sentence 5. Winner benchmark from past entries: 46/50.

## Judge's-view self-check

The judge sees the plain text only, no formatting. Read as plain text the entry is one clean sentence, the punchline ("per my last email") lands at the very end with nothing tacked on after it, and every word is ordinary English with no ambiguous glyphs. Gate check, verified locally: 148 UTF-8 characters (1–200), non-whitespace, exactly one sentence.

## How it runs

`main.ts` (Node 22.18+, no dependencies, fully offline and deterministic) writes the single sentence to `/output/entry.txt` and refuses to write anything outside the gate (1–200 UTF-8 characters, exactly one sentence).

```sh
node main.ts   # writes /output/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes the apology to `/output/entry.txt`
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet for this entry
