import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const ROOTS = ["src/app", "src/components"];
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".css"]);

const RULES = [
  {
    name: "rounded",
    pattern: /\brounded(?:-[a-z0-9[\]/]+)?\b/g,
    allow: (match) => match === "rounded-none",
  },
  {
    name: "shadow",
    pattern: /\b(?:box-shadow|drop-shadow|text-shadow|shadow(?:-[a-z0-9[\]/]+)?)\b/gi,
  },
  {
    name: "gradient",
    pattern: /\b[a-z-]*gradient[a-z-]*\b/gi,
  },
  {
    name: "blur",
    pattern: /\bblur(?:-[a-z0-9[\]/]+)?\b/gi,
  },
  {
    name: "backdrop",
    pattern: /\bbackdrop-[a-z0-9[\]/]+\b/gi,
  },
  {
    name: "ring-offset",
    pattern: /\bring-offset(?:-[a-z0-9[\]/]+)?\b/gi,
  },
  {
    name: "animate",
    pattern: /\banimate-[a-z0-9-]+\b/g,
    allow: (match) => match === "animate-none",
  },
  {
    name: "low-text-opacity",
    pattern: /\bopacity-([0-4]?[0-9])\b/g,
    checkLine: (line) => /\btext-/.test(line),
  },
  {
    name: "emoji",
    pattern: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,
  },
];

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      files.push(...walk(full));
    } else if (EXTENSIONS.has(extname(full))) {
      files.push(full);
    }
  }
  return files;
}

const violations = [];

for (const root of ROOTS) {
  let files = [];
  try {
    files = walk(root);
  } catch {
    continue;
  }

  for (const file of files) {
    const lines = readFileSync(file, "utf8").split(/\r?\n/);
    lines.forEach((line, idx) => {
      for (const rule of RULES) {
        if (rule.checkLine && !rule.checkLine(line)) continue;
        const matches = line.matchAll(rule.pattern);
        for (const m of matches) {
          if (rule.allow && rule.allow(m[0])) continue;
          violations.push(`${file}:${idx + 1} [${rule.name}] -> "${m[0]}"`);
        }
      }
    });
  }
}

if (violations.length > 0) {
  console.error("Flat design check failed:");
  for (const v of violations) {
    console.error("  " + v);
  }
  process.exit(1);
}

console.log("Flat design check passed.");
