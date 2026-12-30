import { existsSync } from "node:fs";
import path from "node:path";

/**
 * True only for the server visitors use. The deploy writes `.next-live` there
 * (.github/workflows/deploy.yml); a developer's computer has no such file, and
 * the deploy's trial run and test builds name their folder in NEXT_DIST_DIR.
 */
export function isLiveServer() {
  if (process.env.NODE_ENV !== "production" || process.env.NEXT_DIST_DIR) return false;
  return existsSync(path.join(process.cwd(), ".next-live"));
}
