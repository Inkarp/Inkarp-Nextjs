/** Next.js calls this once when a server starts. */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { isLiveServer } = await import("@/lib/liveServer");
    if (!isLiveServer()) return;
    const { startFormWatch } = await import("@/lib/formWatch");
    startFormWatch();
  }
}
