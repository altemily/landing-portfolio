import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const HERO_DIR = path.resolve("src/assets/hero");
const QUALITY = "88";

const SHARP_CLI_PACKAGE = "sharp-cli@6.1.0";
const TARGETS = [
  { input: "hero-dark.png", output: "hero-dark.webp" },
  { input: "hero-light.png", output: "hero-light.webp" },
];

const isWin = process.platform === "win32";
const command = isWin ? "cmd.exe" : "npx";

for (const { input, output } of TARGETS) {
  const inputPath = path.join(HERO_DIR, input);
  if (!fs.existsSync(inputPath)) {
    console.error(`Arquivo fonte não encontrado em ${HERO_DIR}: ${input}`);
    process.exit(1);
  }

  const outputPath = path.join(HERO_DIR, output);

  const sharpArgs = ["--yes", SHARP_CLI_PACKAGE, "-i", inputPath, "-o", outputPath, "-f", "webp", "-q", QUALITY];
  const args = isWin ? ["/c", "npx.cmd", ...sharpArgs] : sharpArgs;

  const result = spawnSync(command, args, { stdio: "inherit" });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }

  const inSize = fs.statSync(inputPath).size;
  const outSize = fs.statSync(outputPath).size;
  const reduction = ((1 - outSize / inSize) * 100).toFixed(1);
  console.log(
    `${input} (${(inSize / 1024).toFixed(1)} KB) -> ${output} (${(outSize / 1024).toFixed(1)} KB, -${reduction}%)`,
  );
}
