#!/usr/bin/env bun

import { Command } from "@commander-js/extra-typings";

// ─── ANSI helpers ───────────────────────────────────────────────
const esc = (code: number) => `\x1b[${code}m`;
const RESET = esc(0);

const c = {
  red:     (s: string) => `${esc(31)}${s}${RESET}`,
  green:   (s: string) => `${esc(32)}${s}${RESET}`,
  cyan:    (s: string) => `${esc(36)}${s}${RESET}`,
  bold:    (s: string) => `${esc(1)}${s}${RESET}`,
  dim:     (s: string) => `${esc(2)}${s}${RESET}`,
};

// ─── Beast lookup ───────────────────────────────────────────────
const BEASTS = new Map<string, string>([
  ["tommytrg",   "BIGGEST BEAST OF ALL TIME"],
  ["srikarh",    "MealPal Beast. Never in the office before noon."],
  ["lyul",       "Definitely not a beast. What even is that alias?"],
  ["ruaryt",     "Minecraft and HealthLake beast. Name a more iconic duo."],
  ["patrprk",    "Korean beast. Coffee at 3PM to start the day."],
  ["zagdooru",   "New York beast. Reads the FHIR spec before bed."],
  ["aadeng",     "Liquor beast. Do not drink his liquor."],
  ["aahoskin",   "Greenway beast. Travelling to China."],
  ["ayushags",   "Rippling Beast. Gone but never forgotten."],
  ["adrfan",     "We don't talk about him."],
]);

export function getBeastMessage(alias: string): string {
  return BEASTS.get(alias.toLowerCase())
    ?? "Not a member of #team-thoughts-beasts-chatter, so not a beast.";
}

export function buildManagerOneOnOneDoc(managerAlias: string, today: string): {
  fileName: string;
  content: string;
} {
  return {
    fileName: `1:1 ${managerAlias} Document.md`,
    content: `# 1:1 ${managerAlias} Document\n\n## ${today} - Initial presentation and chat\n`,
  };
}

// ─── Program ────────────────────────────────────────────────────
const program = new Command();

program
  .name("thoughts")
  .description("Not everyone is a beast. See if you're one.")
  .version("1.0.2");

// ─── is-a-beast ─────────────────────────────────────────────────
program
  .command("is-a-beast")
  .description("Check if someone is a beast")
  .argument("<alias>", "Amazon alias to check")
  .action((alias) => {
    const result = getBeastMessage(alias);
    if (BEASTS.has(alias.toLowerCase())) {
      console.log(`\n${c.bold(result)}\n`);
    } else {
      console.log(`\n${c.dim(result)}\n`);
    }
  });

// ─── manager-one-on-one ─────────────────────────────────────────
program
  .command("manager-one-on-one")
  .description("Create a 1:1 doc for your new manager")
  .argument("<manager_alias>", "Your new manager's Amazon alias")
  .action(async (manager_alias) => {
    const today = new Date().toISOString().slice(0, 10);
    const { fileName, content } = buildManagerOneOnOneDoc(manager_alias, today);

    await Bun.write(fileName, content);
    console.log(c.green(`\n  ✓ Created your new 1-1 doc: ${c.bold(fileName)}. \n See you in 6 months! 😂`));
  });

if (import.meta.main) {
  program.parse();
}
