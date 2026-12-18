// JSON Cleanup Sprint: writes the judged Node.js 22 program to
// /output/entry.txt. The program itself is standard-library only.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// Keep the first record for each id, sort by ascending numeric id,
// and preserve every field of the surviving records.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: index the first record seen for each id; later
// duplicates, whatever data they carry, are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare ids by value, so negatives and large safe integers
// order numerically, never as strings. An empty input stays [].
const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const cleaned = [...firstById.values()].sort(byId);
process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
