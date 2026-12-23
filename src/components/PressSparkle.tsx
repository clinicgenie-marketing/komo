/* ---------------------------------------------------------------------------
 * Sparkle and glimmer inside the treatment pages' press card (the owner,
 * 23 December 2026: "subtle sparkle in the green box will do, and
 * interactive glimmer").
 *
 *   Sparkle   a scatter of small four-pointed glints in Muted Gold and Warm
 *             Cream, each resting unseen and now and then catching the
 *             light for a moment; they rise very slowly.
 *   Glimmer   a soft warm light that follows the pointer across the card;
 *             glints near it catch the light more often and more brightly,
 *             and a faint sheen passes across the card as the pointer
 *             arrives. It fades away when the pointer leaves.
 *
 * Drawn on a 2D canvas behind the card's words; it runs only while the card
 * is on screen. With reduced motion it is one still frame of glints and no
 * glimmer.
 * ------------------------------------------------------------------------- */
import { useEffect, useRef } from "react";

type Glint = { x: number; y: number; size: number; period: number; phase: number; gold: boolean; rise: number };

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

export function PressSparkle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(host);
    const gold = rgbOf(css.getPropertyValue("--komo-gold") || "#e0c58f", [224, 197, 143]);
    const cream = rgbOf(css.getPropertyValue("--soft-cream") || "#fdf8ee", [253, 248, 238]);
    const rgba = (c: [number, number, number], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let glints: Glint[] = [];

    const seed = () => {
      const count = Math.round(Math.min(46, Math.max(16, (w * h) / 13000)));
      glints = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 2.5 + Math.random() * Math.random() * 7,
        period: 3 + Math.random() * 5,
        phase: Math.random() * 10,
        gold: Math.random() < 0.65,
        rise: 1 + Math.random() * 3,
      }));
    };

    const size = () => {
      const rect = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      seed();
    };

    // The pointer, eased; how present the glimmer is (0..1); the sheen's
    // progress across the card (0..1, or -1 when none is passing).
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let inside = false;
    let presence = 0;
    let sheen = -1;

    /** One glint: a thin four-pointed star with a small bright core. */
    const glint = (x: number, y: number, r: number, a: number, c: [number, number, number]) => {
      const arm = (dx: number, dy: number) => {
        const g = ctx.createLinearGradient(x - dx, y - dy, x + dx, y + dy);
        g.addColorStop(0, rgba(c, 0));
        g.addColorStop(0.5, rgba(c, a));
        g.addColorStop(1, rgba(c, 0));
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(x - dx, y - dy);
        ctx.lineTo(x + dx, y + dy);
        ctx.stroke();
      };
      ctx.lineWidth = Math.max(0.6, r * 0.12);
      arm(r, 0);
      arm(0, r);
      ctx.lineWidth = Math.max(0.5, r * 0.08);
      arm(r * 0.45, r * 0.45);
      arm(r * 0.45, -r * 0.45);
      const core = ctx.createRadialGradient(x, y, 0, x, y, r * 0.6);
      core.addColorStop(0, rgba(cream, Math.min(1, a * 1.1)));
      core.addColorStop(1, rgba(c, 0));
      ctx.fillStyle = core;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };

    const draw = (time: number, dt: number) => {
      const t = time / 1000;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "lighter";

      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 8);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 8);
      presence += ((inside ? 1 : 0) - presence) * Math.min(1, dt * (inside ? 4 : 2));

      // Glimmer: the soft light under the pointer.
      if (presence > 0.01) {
        const r = Math.max(160, Math.min(w, h) * 0.6);
        const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, r);
        g.addColorStop(0, rgba(gold, 0.16 * presence));
        g.addColorStop(0.45, rgba(gold, 0.05 * presence));
        g.addColorStop(1, rgba(gold, 0));
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // The sheen: a faint diagonal band passing once across the card.
      if (sheen >= 0) {
        sheen += dt / 1.3;
        if (sheen > 1) sheen = -1;
        else {
          const eased = 1 - Math.pow(1 - sheen, 3);
          const x = -w * 0.4 + eased * w * 1.8;
          const band = ctx.createLinearGradient(x - h * 0.6, 0, x + h * 0.2, h);
          const a = 0.09 * Math.sin(sheen * Math.PI);
          band.addColorStop(0, rgba(cream, 0));
          band.addColorStop(0.5, rgba(cream, a));
          band.addColorStop(1, rgba(cream, 0));
          ctx.fillStyle = band;
          ctx.fillRect(0, 0, w, h);
        }
      }

      // Sparkle.
      const near = Math.max(140, Math.min(w, h) * 0.45);
      for (const s of glints) {
        if (!still) {
          s.y -= s.rise * dt;
          if (s.y < -10) {
            s.y = h + 10;
            s.x = Math.random() * w;
          }
        }
        const d = Math.hypot(s.x - pointer.x, s.y - pointer.y);
        const close = presence * Math.max(0, 1 - d / near);
        // Mostly resting; a brief catch of the light each cycle, more often
        // and brighter near the pointer.
        const speed = 1 + close * 1.8;
        const wave = still ? 0.55 + 0.45 * Math.sin(s.phase * 3) : Math.sin(((t * speed) / s.period + s.phase) * Math.PI * 2);
        const sharp = still ? (wave > 0.6 ? 0.6 : 0) : Math.pow(Math.max(0, wave), 8 - close * 5);
        const a = Math.min(0.85, sharp * (0.42 + close * 0.5) + close * 0.12);
        if (a < 0.015) continue;
        glint(s.x, s.y, s.size * (0.75 + sharp * 0.5 + close * 0.35), a, s.gold ? gold : cream);
      }
      ctx.globalCompositeOperation = "source-over";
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

    if (still) draw(0, 0);

    const seen = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      rootMargin: "120px 0px",
    });
    seen.observe(host);

    const resized = new ResizeObserver(() => {
      size();
      if (still) draw(0, 0);
    });
    resized.observe(host);

    const at = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
    };
    const enter = (event: PointerEvent) => {
      at(event);
      if (!inside) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
        sheen = 0;
      }
      inside = true;
    };
    const leave = () => (inside = false);
    // Keyboard focus: the glimmer rests at the card's middle.
    const focus = () => {
      pointer.tx = pointer.x = w * 0.5;
      pointer.ty = pointer.y = h * 0.45;
      inside = true;
      sheen = 0;
    };
    if (!still) {
      host.addEventListener("pointerenter", enter);
      host.addEventListener("pointermove", at);
      host.addEventListener("pointerdown", enter);
      host.addEventListener("pointerleave", leave);
      host.addEventListener("focusin", focus);
      host.addEventListener("focusout", leave);
    }

    return () => {
      stop();
      seen.disconnect();
      resized.disconnect();
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointermove", at);
      host.removeEventListener("pointerdown", enter);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("focusin", focus);
      host.removeEventListener("focusout", leave);
    };
  }, []);

  return <canvas ref={canvasRef} className="press-sparkle" aria-hidden="true" />;
}
