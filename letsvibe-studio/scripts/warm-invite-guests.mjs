/**
 * warm-invite-guests.mjs
 *
 * Bridges the Let's Vibe! podcast guest list (Supabase) to the /vibe warm-invite endpoint.
 * Fetches guests by outreach_status, builds invite payloads, and POSTs to the admin endpoint.
 * Maintains a local ledger to prevent duplicate invites across runs.
 *
 * Usage:
 *   node scripts/warm-invite-guests.mjs
 *     → dry-run, targets "published" guests, no assignedBuddy
 *
 *   node scripts/warm-invite-guests.mjs --status published,recorded --assign brightseth --live
 *     → live mode, targets published + recorded guests, assigns brightseth as buddy
 *
 *   node scripts/warm-invite-guests.mjs --status confirmed --limit 5 --live
 *     → live mode, only first 5 confirmed guests
 *
 * Flags:
 *   --status <s>      Comma-separated outreach_status values to target (default: published)
 *   --assign <handle> /vibe handle for assignedBuddy on every invite (default: null)
 *   --limit <n>       Max number of guests to process (default: unlimited)
 *   --live            Actually POST to the endpoint (default: dry-run, no network calls)
 */

import { createClient } from "@supabase/supabase-js";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------
const __dirname = dirname(fileURLToPath(import.meta.url));
const LEDGER_PATH = resolve(__dirname, "../.warm-invite-ledger.json");
const INVITE_ENDPOINT = "https://www.slashvibe.dev/api/invites/guest";

// ---------------------------------------------------------------------------
// CLI arg parsing (no external lib)
// ---------------------------------------------------------------------------
function parseArgs(argv) {
  const args = argv.slice(2);
  const result = {
    statuses: ["published"],
    assign: null,
    limit: null,
    live: false,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--live") {
      result.live = true;
    } else if (arg === "--status" && args[i + 1]) {
      result.statuses = args[++i].split(",").map((s) => s.trim()).filter(Boolean);
    } else if (arg === "--assign" && args[i + 1]) {
      result.assign = args[++i];
    } else if (arg === "--limit" && args[i + 1]) {
      const n = parseInt(args[++i], 10);
      if (!isNaN(n) && n > 0) result.limit = n;
    }
  }

  return result;
}

// ---------------------------------------------------------------------------
// Ledger helpers
// ---------------------------------------------------------------------------
function loadLedger() {
  if (!existsSync(LEDGER_PATH)) return {};
  try {
    return JSON.parse(readFileSync(LEDGER_PATH, "utf8"));
  } catch {
    return {};
  }
}

function writeLedger(ledger) {
  writeFileSync(LEDGER_PATH, JSON.stringify(ledger, null, 2), "utf8");
}

// ---------------------------------------------------------------------------
// One-liner builder
// ---------------------------------------------------------------------------
function buildOneLiner(guest) {
  if (guest.bio && guest.bio.trim()) {
    const bio = guest.bio.trim();
    return bio.length > 140 ? bio.slice(0, 137).trimEnd() + "..." : bio;
  }
  const parts = [];
  if (guest.role) parts.push(guest.role);
  if (guest.company) parts.push(`at ${guest.company}`);
  const fallback = parts.length > 0 ? parts.join(" ") : "building in public";
  return fallback.length > 140 ? fallback.slice(0, 137).trimEnd() + "..." : fallback;
}

// ---------------------------------------------------------------------------
// xHandle normalizer
// ---------------------------------------------------------------------------
function normalizeHandle(twitter) {
  if (!twitter) return null;
  return twitter.startsWith("@") ? twitter.slice(1) : twitter;
}

// ---------------------------------------------------------------------------
// Build the request body for a guest
// ---------------------------------------------------------------------------
function buildPayload(guest, assignedBuddy) {
  return {
    name: guest.name,
    xHandle: normalizeHandle(guest.twitter),
    oneLiner: buildOneLiner(guest),
    topics: guest.topics || [],
    techStack: [],
    assignedBuddy: assignedBuddy || null,
    guestId: guest.id,
    createdBy: "podcast-pipeline",
  };
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const opts = parseArgs(process.argv);

  // Validate env
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;
  const VIBE_ADMIN_SECRET = process.env.VIBE_ADMIN_SECRET;

  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
    console.error("ERROR: SUPABASE_URL and SUPABASE_SERVICE_KEY must be set in environment.");
    process.exitCode = 1;
    return;
  }

  if (opts.live && !VIBE_ADMIN_SECRET) {
    console.error("ERROR: VIBE_ADMIN_SECRET must be set when running in --live mode.");
    process.exitCode = 1;
    return;
  }

  // Print header
  const mode = opts.live ? "LIVE" : "DRY-RUN";
  console.log(`\n=== warm-invite-guests [${mode}] ===`);
  console.log(`Target status: ${opts.statuses.join(", ")}`);
  console.log(`Assigned buddy: ${opts.assign || "(none)"}`);
  if (opts.limit) console.log(`Limit: ${opts.limit}`);
  console.log("");

  // Build Supabase client
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  // Fetch guests
  const { data: allGuests, error } = await supabase
    .from("guests")
    .select("*")
    .in("outreach_status", opts.statuses);

  if (error) {
    console.error("ERROR: Supabase query failed:", error.message);
    process.exitCode = 1;
    return;
  }

  let guests = allGuests || [];
  if (opts.limit) guests = guests.slice(0, opts.limit);

  // Load ledger
  const ledger = loadLedger();

  // Counters
  let processed = 0;
  let minted = 0;
  let wouldMint = 0;
  let skippedAlready = 0;
  let skippedNoIdentity = 0;

  // Process each guest
  for (const guest of guests) {
    // Skip if already invited
    if (ledger[guest.id]) {
      console.log(`  skip (already invited): ${guest.name}`);
      skippedAlready++;
      continue;
    }

    const payload = buildPayload(guest, opts.assign);

    // Check identity: at minimum need name or xHandle
    if (!payload.name && !payload.xHandle) {
      console.log(`  skip (no identity — no name or xHandle): guest id=${guest.id}`);
      skippedNoIdentity++;
      continue;
    }

    processed++;

    if (!opts.live) {
      // Dry-run: print what would be sent
      wouldMint++;
      console.log(`\n[would-mint] ${payload.name || `@${payload.xHandle}`}`);
      console.log(`  xHandle:  ${payload.xHandle || "(none)"}`);
      console.log(`  joinUrl:  (would mint)`);
      console.log(`  oneLiner: ${payload.oneLiner}`);
      console.log(`  topics:   ${payload.topics.join(", ") || "(none)"}`);
      console.log(`  payload:  ${JSON.stringify(payload, null, 4).split("\n").join("\n  ")}`);
    } else {
      // Live: POST to endpoint
      let resp;
      try {
        resp = await fetch(INVITE_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-admin-token": VIBE_ADMIN_SECRET,
          },
          body: JSON.stringify(payload),
        });
      } catch (fetchErr) {
        console.error(`  ERROR: network request failed for ${guest.name}: ${fetchErr.message}`);
        continue;
      }

      if (resp.status === 401) {
        console.error("ERROR: 401 Unauthorized — check VIBE_ADMIN_SECRET.");
        process.exitCode = 1;
        return;
      }

      if (resp.status === 400) {
        console.warn(`  WARN: 400 for ${guest.name} (missing name or xHandle) — skipping.`);
        skippedNoIdentity++;
        processed--;
        continue;
      }

      if (!resp.ok) {
        const body = await resp.text().catch(() => "(unreadable)");
        console.error(`  ERROR: unexpected ${resp.status} for ${guest.name}: ${body}`);
        continue;
      }

      let result;
      try {
        result = await resp.json();
      } catch {
        console.error(`  ERROR: could not parse response JSON for ${guest.name}`);
        continue;
      }

      minted++;

      // Update ledger immediately after each success
      ledger[guest.id] = {
        code: result.code || null,
        joinUrl: result.joinUrl || null,
        name: guest.name,
        createdAt: new Date().toISOString(),
      };
      writeLedger(ledger);

      console.log(`\n[minted] ${payload.name || `@${payload.xHandle}`}`);
      console.log(`  xHandle:  ${payload.xHandle || "(none)"}`);
      console.log(`  joinUrl:  ${result.joinUrl || "(none)"}`);
      if (result.firstDmDraft) {
        console.log(`  firstDmDraft:`);
        const draft = result.firstDmDraft;
        draft.split("\n").forEach((line) => console.log(`    ${line}`));
      }
    }
  }

  // Summary
  console.log(`\n=== Summary ===`);
  if (opts.live) {
    console.log(`  Processed:              ${processed}`);
    console.log(`  Minted (live):          ${minted}`);
  } else {
    console.log(`  Processed:              ${processed}`);
    console.log(`  Would-mint (dry-run):   ${wouldMint}`);
  }
  console.log(`  Skipped (already):      ${skippedAlready}`);
  console.log(`  Skipped (no identity):  ${skippedNoIdentity}`);
  console.log("");
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exitCode = 1;
});
