// Kite Duel — entry for make.fun bounty
// "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261202-0800).
//
// main.ts copies POST.json from the repository (MAKEFUN_BOT_DIR, default
// /bot) to the output directory (MAKEFUN_OUTPUT_DIR, default /output).
// That is all it has to do. It never writes to the bot directory, so it
// runs fine when /bot is read-only.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const src = join(botDir, "POST.json");
if (!existsSync(src)) {
  throw new Error(`POST.json not found in bot dir: ${src}`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POST.json"));
