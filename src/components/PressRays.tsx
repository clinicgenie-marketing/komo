/* ---------------------------------------------------------------------------
 * Light rays inside the treatment pages' press card (the owner, 23 December
 * 2026: "needs to be prestigious, try a light ray, inside the green box",
 * after React Bits' Particle Rays; our own drawing, in KOMO's colours).
 *
 * A soft light falls from just above the card's top edge: a fan of rays in
 * Muted Gold and Warm Cream that slowly breathe and sway, a glow where they
 * begin, and motes of light drifting in the beam, twinkling. Rolling over
 * the card brightens it a little. A few larger glints catch the light.
 *
 * Drawn on a 2D canvas behind the card's words. The rays are drawn at a
 * seventh of the size and enlarged, which softens them for free; the motes
 * at full size. It runs only while the card is on screen; with reduced
 * motion it is one still frame.
 * ------------------------------------------------------------------------- */
import { useEffect, useRef } from "react";

type Mote = { x: number; y: number; r: number; speed: number; drift: number; phase: number; twinkle: number; gold: boolean };

const RAYS = 13;
const MOTES = 210;

/** "#e0c58f" or "rgb(224 197 143)" to [r, g, b]. */
function rgbOf(value: string, fallback: [number, number, number]): [number, number, number] {
  const v = value.trim();
  const hex = /^#([0-9a-f]{6})$/i.exec(v);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const nums = v.match(/[\d.]+/g);
  if (nums && nums.length >= 3) return [Number(nums[0]), Number(nums[1]), Number(nums[2])];
  return fallback;
}

export function PressRays() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const soft = document.createElement("canvas");
    const sctx = soft.getContext("2d");
    if (!sctx) return;

    const css = getComputedStyle(host);
    const gold = rgbOf(css.getPropertyValue("--komo-gold") || "#e0c58f", [224, 197, 143]);
    const cream = rgbOf(css.getPropertyValue("--soft-cream") || "#fdf8ee", [253, 248, 238]);
    const rgba = (c: [number, number, number], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let motes: Mote[] = [];
    // Each ray's angle (from straight down), width and rhythm.
    const rays = Array.from({ length: RAYS }, (_, i) => {
      const t = i / (RAYS - 1) - 0.5;
      return {
        angle: t * 1.15 + (Math.random() - 0.5) * 0.08,
        width: 0.035 + Math.random() * 0.06,
        speed: 0.15 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        gold: i % 4 !== 1,
      };
    });

    const source = () => ({ x: w * 0.5, y: -h * 0.12 });

    const seed = () => {
      const s = source();
      motes = Array.from({ length: MOTES }, () => {
        // Within the cone, more of them near its middle.
        const a = (Math.random() + Math.random() - 1) * 0.55;
        const d = (0.15 + Math.random() * 1.05) * h * 1.15;
        return {
          x: s.x + Math.sin(a) * d,
          y: s.y + Math.cos(a) * d,
          r: 0.4 + Math.random() * Math.random() * Math.random() * 2.4,
          speed: 2 + Math.random() * 7,
          drift: (Math.random() - 0.5) * 5,
          phase: Math.random() * Math.PI * 2,
          twinkle: 0.6 + Math.random() * 2.2,
          gold: Math.random() < 0.6,
        };
      });
    };

    const size = () => {
      const rect = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      soft.width = Math.max(1, Math.round(w / 7));
      soft.height = Math.max(1, Math.round(h / 7));
      seed();
    };

    let glow = 0; // 0..1, eased towards 1 while the card is rolled over
    let hover = false;

    const draw = (time: number, dt: number) => {
      const t = time / 1000;
      const s = source();
      const lift = 1 + glow * 0.45;

      // Rays, at a seventh of the size.
      const k = soft.width / w;
      sctx.setTransform(1, 0, 0, 1, 0, 0);
      sctx.clearRect(0, 0, soft.width, soft.height);
      sctx.setTransform(k, 0, 0, k, 0, 0);
      sctx.globalCompositeOperation = "lighter";
      const len = Math.hypot(w, h) * 1.15;
      // The beam's body: one wide, faint cone under the rays.
      {
        const half = 0.62;
        const body = sctx.createLinearGradient(s.x, s.y, s.x, s.y + len * 0.8);
        body.addColorStop(0, rgba(gold, 0.2 * lift));
        body.addColorStop(0.45, rgba(gold, 0.06 * lift));
        body.addColorStop(1, rgba(gold, 0));
        sctx.fillStyle = body;
        sctx.beginPath();
        sctx.moveTo(s.x, s.y);
        sctx.lineTo(s.x + Math.sin(-half) * len, s.y + Math.cos(-half) * len);
        sctx.lineTo(s.x + Math.sin(half) * len, s.y + Math.cos(half) * len);
        sctx.closePath();
        sctx.fill();
      }
      for (const ray of rays) {
        const sway = Math.sin(t * ray.speed * 0.5 + ray.phase) * 0.025;
        const breathe = 0.55 + 0.45 * Math.sin(t * ray.speed + ray.phase);
        const a = ray.angle + sway;
        const half = ray.width * (0.8 + 0.4 * breathe);
        const ex1 = s.x + Math.sin(a - half) * len;
        const ey1 = s.y + Math.cos(a - half) * len;
        const ex2 = s.x + Math.sin(a + half) * len;
        const ey2 = s.y + Math.cos(a + half) * len;
        const grad = sctx.createLinearGradient(s.x, s.y, s.x + Math.sin(a) * len * 0.85, s.y + Math.cos(a) * len * 0.85);
        const c = ray.gold ? gold : cream;
        const peak = (0.13 + 0.2 * breathe) * lift;
        grad.addColorStop(0, rgba(c, peak));
        grad.addColorStop(0.35, rgba(c, peak * 0.45));
        grad.addColorStop(1, rgba(c, 0));
        sctx.fillStyle = grad;
        sctx.beginPath();
        sctx.moveTo(s.x, s.y);
        sctx.lineTo(ex1, ey1);
        sctx.lineTo(ex2, ey2);
        sctx.closePath();
        sctx.fill();
      }
      // The glow where the light begins.
      const g = sctx.createRadialGradient(s.x, s.y + h * 0.1, 0, s.x, s.y + h * 0.1, h * 0.55);
      g.addColorStop(0, rgba(cream, 0.34 * lift));
      g.addColorStop(0.4, rgba(gold, 0.14 * lift));
      g.addColorStop(1, rgba(gold, 0));
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, w, h);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(soft, 0, 0, canvas.width, canvas.height);

      // Motes, at full size.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "lighter";
      const reach = h * 1.3;
      for (const m of motes) {
        if (!still) {
          m.y += m.speed * dt;
          m.x += (m.drift + Math.sin(t * 0.6 + m.phase) * 3) * dt;
          if (m.y > h + 4) {
            const a = (Math.random() + Math.random() - 1) * 0.55;
            m.y = s.y + h * 0.12 + Math.random() * h * 0.1;
            m.x = s.x + Math.sin(a) * (m.y - s.y);
          }
        }
        const dist = Math.hypot(m.x - s.x, m.y - s.y);
        const fade = Math.max(0, 1 - dist / reach);
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * m.twinkle + m.phase));
        const alpha = fade * tw * (0.7 + glow * 0.3);
        if (alpha < 0.02) continue;
        const c = m.gold ? gold : cream;
        const r = m.r * (1 + glow * 0.3);
        if (m.r > 1.5) {
          // A glint: a soft halo round the larger motes.
          const halo = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, r * 5);
          halo.addColorStop(0, rgba(c, Math.min(1, alpha * 0.5)));
          halo.addColorStop(1, rgba(c, 0));
          ctx.fillStyle = halo;
          ctx.fillRect(m.x - r * 5, m.y - r * 5, r * 10, r * 10);
        }
        ctx.fillStyle = rgba(c, Math.min(1, alpha));
        ctx.beginPath();
        ctx.arc(m.x, m.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      glow += ((hover ? 1 : 0) - glow) * Math.min(1, dt * 3);
    };

    size();

    let frame = 0;
    let last = 0;
    let running = false;
    const loop = (time: number) => {
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
      last = time;
      draw(time, dt);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || still) return;
      running = true;
      last = 0;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    if (still) draw(4000, 0);

    const seen = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      rootMargin: "120px 0px",
    });
    seen.observe(host);

    const resized = new ResizeObserver(() => {
      size();
      if (still) draw(4000, 0);
    });
    resized.observe(host);

    const enter = () => (hover = true);
    const leave = () => (hover = false);
    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("focusin", enter);
    host.addEventListener("focusout", leave);

    return () => {
      stop();
      seen.disconnect();
      resized.disconnect();
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("focusin", enter);
      host.removeEventListener("focusout", leave);
    };
  }, []);

  return <canvas ref={canvasRef} className="press-rays" aria-hidden="true" />;
}
