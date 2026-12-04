// SOL Tomorrow: The Sharpest Call Wins — entry program (Node 22, no deps).
//
// Live anchor (fetched at build time, 2026-12-05 ~00:35 WIB / 17:35 UTC 4 Dec):
//   SOL $64.39 (CoinGecko, -5.36% 24h); 24h range $64.03-$70.87 (CoinGlass/Bybit).
//   Dec 3 flush low $62.35; Dec 4 daily: open $68.77, high $69.90, low $64.03.
// Driver: Thursday's NSA/White House quantum-cryptography warning crashed BTC
//   -13% to ~$51k and SOL -12.2%, with $2.64B liquidations ($56.5M SOL longs,
//   $50.8M of them longs). Friday SOL bounced off $62.35 toward $68, then faded
//   back to $64 as the Foundation's post-quantum roadmap (mainnet protection
//   by March 2027) steadied nerves and spot buying stepped in. Saturday call:
//   thin weekend liquidity pins SOL near the $64 handle — tight $63-$65 range.
//   Invalid below $62.35 (Thursday's flush low): losing it reopens $56.
//
// Deterministic and offline: the entry text is a constant baked in at build
// time. Two runs produce byte-identical /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes Saturday at $63-$65 after the quantum-FUD flush: $56.5M of longs liquidated, spot buyers stepping in at $64, and the Foundation's 2027 post-quantum roadmap steadying nerves. Invalid below $62.35: losing Thursday's flush low breaks the recovery and reopens the slide toward $56.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
