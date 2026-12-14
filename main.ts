import fs from "node:fs";
import path from "node:path";

const FORMULA = [
  '1.SHEET: 4-view turnaround + 6 expressions + 3 poses. ANCHOR, pasted in every prompt: "Mira, 5.5-head girl, freckles, navy #1F2A44 bob, mustard #E0A800 coat, teal #2A9D8F scarf, silver key left hand".',
  "2.BOARD: script->shot list (ID, angle, <=4s). Seed 1234 fixed; 3 ref images, IP-Adapter 0.8, LoRA 0.7; 1 BG plate/scene; same props; 180deg rule. Re-anchor to sheet every 2nd shot.",
  "3.VOICE: alto, 150wpm, calm; clone once, same ID/EQ. Record lines first (+0.3s pad). Lip-sync by visemes (Wav2Lip), off <=2 frames. Ambience bed, SFX on hits, BGM -18dB, duck 6dB under lines.",
  '4.SHOT: "ANCHOR, ACTION, CAM, LIGHT, STYLE. NEG: off-model face, wrong hair color, extra fingers, flicker". Approve low-res keyframes first.',
  "5.QC: 2x upscale, interp off on fast limbs, inpaint, deflicker. Export 1080p 24fps H.264 18Mbps, AAC 48k, -14 LUFS.",
  "6.FIXES (compare to sheet): face drift->ref+0.1, re-anchor; coat color->pin hex, inpaint; hands->NEG, redo; flicker->lock light; lip off->trim; BG shift->plate.",
].join("\n");

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), FORMULA, "utf8");
