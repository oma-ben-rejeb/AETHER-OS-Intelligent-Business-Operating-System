import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(__dirname, "../data/db.json");
export const readDB = () => JSON.parse(fs.readFileSync(file, "utf8"));
export const writeDB = (db: unknown) => fs.writeFileSync(file, JSON.stringify(db, null, 2));
