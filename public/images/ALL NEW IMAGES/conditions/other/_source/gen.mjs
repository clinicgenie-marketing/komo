// Generate before/after halves with Z-Image Turbo via the ComfyUI API, then
// composite each pair into one 16:9 image with a thin white divider.
// Usage: node gen.mjs <outDir> <jobs.json> [only-id]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire("C:/Users/admin/Desktop/komo/website/package.json");
const sharp = require("sharp");

const API = "http://127.0.0.1:8188";
const [outDir, jobsFile, only] = process.argv.slice(2);
const jobs = JSON.parse(fs.readFileSync(jobsFile, "utf8"));
fs.mkdirSync(outDir, { recursive: true });

const W = 832, H = 944;

function graph(prompt, seed, prefix) {
  return {
    1: { class_type: "UNETLoader", inputs: { unet_name: "z_image_turbo_bf16.safetensors", weight_dtype: "default" } },
    2: { class_type: "CLIPLoader", inputs: { clip_name: "qwen_3_4b.safetensors", type: "lumina2", device: "default" } },
    3: { class_type: "VAELoader", inputs: { vae_name: "ae.safetensors" } },
    4: { class_type: "ModelSamplingAuraFlow", inputs: { model: ["1", 0], shift: 3 } },
    5: { class_type: "CLIPTextEncode", inputs: { clip: ["2", 0], text: prompt } },
    6: { class_type: "ConditioningZeroOut", inputs: { conditioning: ["5", 0] } },
    7: { class_type: "EmptySD3LatentImage", inputs: { width: W, height: H, batch_size: 1 } },
    8: {
      class_type: "KSampler",
      inputs: {
        model: ["4", 0], positive: ["5", 0], negative: ["6", 0], latent_image: ["7", 0],
        seed, steps: 9, cfg: 1, sampler_name: "res_multistep", scheduler: "simple", denoise: 1,
      },
    },
    9: { class_type: "VAEDecode", inputs: { samples: ["8", 0], vae: ["3", 0] } },
    10: { class_type: "SaveImage", inputs: { images: ["9", 0], filename_prefix: prefix } },
  };
}

async function run(prompt, seed, prefix) {
  const res = await fetch(`${API}/prompt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt: graph(prompt, seed, prefix) }),
  });
  const { prompt_id, error, node_errors } = await res.json();
  if (!prompt_id) throw new Error(JSON.stringify({ error, node_errors }));
  for (;;) {
    await new Promise((r) => setTimeout(r, 1500));
    const h = await (await fetch(`${API}/history/${prompt_id}`)).json();
    const entry = h[prompt_id];
    if (!entry) continue;
    if (entry.status?.status_str === "error") throw new Error("ComfyUI error: " + JSON.stringify(entry.status.messages).slice(0, 800));
    const img = Object.values(entry.outputs || {}).flatMap((o) => o.images || [])[0];
    if (!img) continue;
    const q = new URLSearchParams({ filename: img.filename, subfolder: img.subfolder, type: img.type });
    return Buffer.from(await (await fetch(`${API}/view?${q}`)).arrayBuffer());
  }
}

for (const job of jobs) {
  if (only && job.id !== only) continue;
  const seed = job.seed ?? 1234;
  const style = jobs.styleOverride ?? job.style;
  const before = await run(`${job.before}\n\n${style}`, seed, `komo/${job.id}-before`);
  const after = await run(`${job.after}\n\n${style}`, seed, `komo/${job.id}-after`);
  fs.writeFileSync(path.join(outDir, `${job.id}-before.png`), before);
  fs.writeFileSync(path.join(outDir, `${job.id}-after.png`), after);
  const gap = 6;
  await sharp({ create: { width: W * 2 + gap, height: H, channels: 3, background: "#ffffff" } })
    .composite([{ input: before, left: 0, top: 0 }, { input: after, left: W + gap, top: 0 }])
    .png()
    .toFile(path.join(outDir, `${job.id}.png`));
  console.log("done", job.id);
}
