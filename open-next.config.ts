import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Website statis: semua halaman di-prerender saat build dan disajikan dari
// Workers static assets (read-only, tanpa revalidation, tanpa R2/KV).
// Jika nanti butuh ISR/revalidate, ganti ke R2 incremental cache.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
