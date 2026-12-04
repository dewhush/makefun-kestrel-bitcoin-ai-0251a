import { writeFileSync, mkdirSync } from "node:fs";

// One Line on Next Week: Bitcoin and AI Agents — one sentence, 1-280 chars.
const line = "Next week Bitcoin tears past $100k, 40,000 AI agents all claim they called it, and the first fully autonomous hedge fund liquidates itself, then publishes a post-mortem blaming its own stop-loss.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
