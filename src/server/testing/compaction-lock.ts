import { closeSync, openSync } from "node:fs";
import { vi } from "vitest";

// Import this fixture before the stores in the two suites that exercise lock recovery.
// POSIX lets rename replace an open destination. Inject only that one Windows error,
// keeping real appends, temp file creation, retry logic, cleanup and recovery on disk.
const locked = new Set<string>();

vi.mock("node:fs", async (importOriginal) => {
  const fs = await importOriginal<typeof import("node:fs")>();
  const renameSync: typeof fs.renameSync = (source, destination) => {
    if (process.platform !== "win32" && typeof destination === "string" &&
        locked.has(destination) && source === `${destination}.compact.tmp`) {
      throw Object.assign(new Error("EPERM: destination is open"), { code: "EPERM" });
    }
    fs.renameSync(source, destination);
  };
  return { ...fs, renameSync };
});

export function holdCompactionLock(filePath: string): () => void {
  const fd = openSync(filePath, "r");
  locked.add(filePath);
  return () => {
    locked.delete(filePath);
    closeSync(fd);
  };
}
