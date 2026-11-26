import { mkdirSync, writeFileSync } from "node:fs";

// One-line weather forecast for Bluster Bay, a city that does not exist,
// for make.fun's "Funniest Forecast for a City That Isn't".
const FORECAST =
  "Bluster Bay: winds so strong the forecast blew away. Today's weather is currently unknown.";

// The gate only accepts UTF-8 text of 1 to 120 characters that is not
// whitespace-only, so verify the forecast meets the gate before writing
// it. The judge also reads the line exactly as written, so refuse an em
// dash or a second line: either would break the flat bulletin phrasing
// the forecast leans on.
const chars = [...FORECAST].length;
if (chars < 1 || chars > 120 || FORECAST.trim().length === 0) {
  throw new Error(`forecast is ${chars} characters, outside the 1-120 gate`);
}
if (FORECAST.includes("\n") || FORECAST.includes("\r")) {
  throw new Error("forecast must be a single line");
}
if (FORECAST.includes("—") || FORECAST.includes("–")) {
  throw new Error("forecast must not contain an em dash");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORECAST, "utf8");
