import fs from "node:fs";
import path from "node:path";

const FORMULA = [
  '1.SHEET: turnaround, 6 expressions (E1-6), 3 poses, 5 mouth shapes. ANCHOR=[name],[heads],[face],[hair #hex],[outfit #hex],[prop], pasted every prompt. Ex: "Mira, 5.5-head, freckles, navy #1F2A44 bob, mustard #E0A800 coat".',
  "2.BOARD: script->shot list (ID, angle, E-ID, <=4s). Seed 1234; 3 refs, IP-Adapter 0.8, LoRA 0.7; 1 BG plate/scene; 180deg rule; hard cuts, dissolve only between scenes. Re-anchor every 2nd shot.",
  "3.VOICE: alto, 150wpm; clone once, same ID/EQ. Record lines first (+0.3s pad). Wav2Lip, off <=2 frames. Ambience+SFX on hits, BGM -18dB, duck 6dB.",
  '4.SHOT: "ANCHOR, ACTION, 35mm eye-level, key 5600K upper-left, cel-shade. NEG: off-model face, wrong hair color, extra fingers, flicker". Approve low-res keyframes first.',
  "5.QC: 2x Real-ESRGAN, no interp on fast limbs, inpaint, deflicker. Export 1080p 24fps H.264 18Mbps, AAC 48k, -14 LUFS.",
  "6.FIXES: face drifts->IP-Adapter +0.1; color->pin hex, inpaint; hands->NEG, redo; flicker->lock light; lips off->shift audio; BG moves->plate.",
].join("\n");

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), FORMULA, "utf8");
