import { mkdirSync, writeFileSync } from "node:fs";

// The joke: fixing one typo ("recieve" -> "receive") escalates into a
// tribunal — a linguist, a lawyer and a priest in three of the 47 tabs —
// and the agent, reasoning in total earnest, refuses to change a single
// letter without a witness. The punchline is the witness: a machine that
// treats a spelling fix like a sworn testimony.
const LINE =
  "Tab 3 is a linguist, tab 19 is a lawyer, tab 47 is a priest, and all of them agree I cannot change 'recieve' to 'receive' without a witness.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
