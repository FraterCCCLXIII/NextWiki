import { db } from "../../../index.js";
import { applyCuration, printReport } from "./apply.js";

/**
 *   pnpm db:curate:timeline                  re-apply every curation set (no reseed needed)
 *   pnpm db:curate:timeline --check          resolve and report, write nothing
 *   pnpm db:curate:timeline --only corridor-same-as,corridor-types
 *   pnpm db:curate:timeline --strict         exit 1 if any entry could not be applied
 */
const args = process.argv.slice(2);
const check = args.includes("--check");
const only = args.includes("--only") ? args[args.indexOf("--only") + 1]!.split(",") : undefined;
const report = await applyCuration(db, { check, only });
printReport(report, check);
process.exit(args.includes("--strict") && report.problems.length ? 1 : 0);
