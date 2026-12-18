"use client";
import { useEffect, useId, useRef, useState } from "react";

export default function DateReveal({
  date,
  zone,
}: {
  date: string;
  zone: string;
}) {
  const card = useRef<HTMLTimeElement>(null);
  const id = useId();
  const [stage, setStage] = useState<"ready" | "scratching" | "done">("ready");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.55) return;
        observer.disconnect();
        setStage("scratching");
      },
      { threshold: 0.55 },
    );
    observer.observe(card.current!);
    return () => observer.disconnect();
  }, []);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    dateStyle: "full",
  }).formatToParts(new Date(date));
  const part = (key: string) => parts.find((p) => p.type === key)?.value;
  return (
    <time ref={card} dateTime={date} className="date-window" data-stage={stage}>
      <span className="date-print">
        {part("month")}
        <strong>{part("day")}</strong>
        {part("year")}
        <i>{part("weekday")}</i>
      </span>
      {stage !== "done" && (
        <svg
          className="date-mask"
          aria-hidden="true"
          viewBox="0 0 330 250"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setStage("done");
          }}
        >
          <defs>
            <linearGradient id={id + "foil"} x2="1" y2="1">
              <stop stopColor="var(--charcoal)" />
              <stop offset="1" stopColor="#4b3b2d" />
            </linearGradient>
            <pattern
              id={id + "stars"}
              width="42"
              height="37"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="8" cy="7" r="1" fill="var(--color-gold)" />
              <path
                d="M30 20l1 4 3 1-3 1-1 4-1-4-3-1 3-1z"
                fill="var(--color-gold)"
                opacity=".55"
              />
            </pattern>
            <mask id={id + "scratch"}>
              <rect width="330" height="250" fill="white" />
              <path
                className="scratch-line"
                pathLength="1"
                fill="none"
                stroke="black"
                strokeWidth="40"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M-8 35 L113 -6 Q118 -3 4 65 L206 -7 L-5 99 L284 -5 L6 131 L340 6 L-5 169 L332 43 L-2 202 L336 80 L8 233 L335 119 L44 254 L332 156 L121 255 L336 194 L211 258 L340 227"
              />
            </mask>
          </defs>
          <g mask={`url(#${id}scratch)`}>
            <rect width="330" height="250" fill={`url(#${id}foil)`} />
            <rect width="330" height="250" fill={`url(#${id}stars)`} />
          </g>
        </svg>
      )}
    </time>
  );
}
