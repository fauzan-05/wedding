"use client";
import { useEffect, useRef } from "react";

const strokes = [
  [-10, 35],
  [100, -5],
  [0, 66],
  [190, -8],
  [-6, 98],
  [284, -5],
  [0, 131],
  [340, 6],
  [-5, 169],
  [332, 43],
  [-2, 202],
  [336, 80],
  [8, 233],
  [335, 119],
  [44, 254],
  [332, 156],
  [121, 255],
  [336, 194],
  [211, 258],
  [340, 227],
];

function paintFoil(ctx: CanvasRenderingContext2D) {
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  const foil = ctx.createLinearGradient(0, 0, 330, 250);
  foil.addColorStop(0, "#211d1c");
  foil.addColorStop(1, "#4b3b2d");
  ctx.fillStyle = foil;
  ctx.fillRect(0, 0, 330, 250);
  ctx.fillStyle = "#ebce97";
  for (let x = 8; x < 330; x += 42) {
    for (let y = 7; y < 250; y += 37) {
      ctx.fillRect(x, y, 1.6, 1.6);
      ctx.fillRect(x + 21, y + 14, 1, 7);
      ctx.fillRect(x + 18, y + 17, 7, 1);
    }
  }
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = 42;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

export default function DateReveal({
  date,
  zone,
}: {
  date: string;
  zone: string;
}) {
  const foil = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = foil.current!;
    const context2d = canvas.getContext("2d");
    const cover = document.querySelector<HTMLDialogElement>("dialog.letter");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!context2d || !("IntersectionObserver" in window)) return;
    const ctx = context2d;
    let frame = 0;
    let started = 0;
    function scratch(now: number) {
      if (!started) started = now;
      const progress = Math.min(1, (now - started) / 2400);
      const position = progress * (strokes.length - 1);
      const i = Math.floor(position);

      ctx.beginPath();
      ctx.moveTo(strokes[0][0], strokes[0][1]);
      for (let j = 1; j <= i; j++) ctx.lineTo(strokes[j][0], strokes[j][1]);
      if (i < strokes.length - 1) {
        const [x, y] = strokes[i];
        const [nextX, nextY] = strokes[i + 1];
        ctx.lineTo(
          x + (nextX - x) * (position - i),
          y + (nextY - y) * (position - i),
        );
      }
      ctx.stroke();
      if (progress < 1) frame = requestAnimationFrame(scratch);
      else canvas.hidden = true;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.5 || cover?.open || document.hidden)
          return;
        observer.disconnect();
        frame = requestAnimationFrame(scratch);
      },
      { threshold: 0.5 },
    );
    function prepare() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      started = 0;
      canvas.hidden = motion.matches;
      if (motion.matches) return;
      paintFoil(ctx);
      if (!cover?.open) observer.observe(canvas);
    }
    function resume() {
      if (!document.hidden && !canvas.hidden && !started && !cover?.open) {
        observer.unobserve(canvas);
        observer.observe(canvas);
      }
    }
    prepare();
    cover?.addEventListener("close", prepare);
    motion.addEventListener("change", prepare);
    document.addEventListener("visibilitychange", resume);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      cover?.removeEventListener("close", prepare);
      motion.removeEventListener("change", prepare);
      document.removeEventListener("visibilitychange", resume);
    };
  }, []);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    dateStyle: "full",
  }).formatToParts(new Date(date));
  const part = (key: string) => parts.find((p) => p.type === key)?.value;
  return (
    <time dateTime={date} className="date-window">
      <span className="date-print">
        {part("month")}
        <strong>{part("day")}</strong>
        {part("year")}
        <i>{part("weekday")}</i>
      </span>
      <canvas
        ref={foil}
        width={660}
        height={500}
        className="date-mask"
        aria-hidden="true"
      />
    </time>
  );
}
