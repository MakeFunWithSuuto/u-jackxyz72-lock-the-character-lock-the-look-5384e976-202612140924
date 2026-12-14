import fs from "node:fs";
import path from "node:path";

const FORMULA = [
  "1.SHEET: Gray 4-view turnaround + expression/pose sheet. Lock original hero (e.g. Mira): face (freckles), hair (bob), outfit+3 hex colors (navy), left prop, 5.5-head proportions.",
  "2.CONTINUITY: Fix seed/setup, ref 0.8, LoRA 0.75/adapter 0.7; pin wardrobe, prop & 1 BG plate/scene. Re-anchor cuts to sheet (chain <=2 end-frames); hold eyeline/180deg.",
  "3.SOUND FIRST: Lock voice ID/EQ; record dialogue (+0.3s pad) for timing. Lip-sync lit 3/4 face (<=40ms jaw mask). Ambience bed; cue SFX to hits, BGM swells/drops to beats (duck lines).",
  '4.PROMPT: "[CHAR], [SCENE], [ACTION], [CAM], [LIGHT], [STYLE]. NEG: extra limbs, drift, flicker, text." Approve low-res keyframes; animate 3-4s to audio.',
  "5.QC/EXPORT (locked cut): Detail-safe 2x upscale, interp off on fast limbs, inpaint flaws, deflicker, match grade+grain. Export 1080p 24fps CFR H.264 18Mbps, AAC 48k/256k, -14 LUFS.",
  "6.FIXES: Drift->raise ref/LoRA, re-anchor; Flicker->cut motion, lock light; Sync->reaction cut/trim; Muddy->duck BGM, prune SFX.",
].join("\n");

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), FORMULA, "utf8");
