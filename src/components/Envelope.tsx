"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { names } from "@/config/wedding";
import "./envelope.css";

export default function Envelope({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opening, setOpening] = useState(false);
  useLayoutEffect(() => {
    const node = dialog.current!;
    // The server paints the open cover. Promote it to a modal before paint.
    node.removeAttribute("open");
    if (!location.hash) node.showModal();
    return () => node.close();
  }, []);
  function open() {
    if (opening || !dialog.current?.open) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      dialog.current?.close();
    else setOpening(true);
  }
  return (
    <>
      <dialog
        open
        ref={dialog}
        aria-label="Wedding invitation"
        className="letter"
        onClose={() => setOpening(false)}
      >
        <button
          type="button"
          className="cover-button"
          aria-label="Open invitation"
          onPointerDown={(event) => {
            if (event.button === 0) open();
          }}
          onWheel={(event) => {
            if (!event.ctrlKey && (event.deltaX || event.deltaY)) open();
          }}
          onKeyDown={(event) => {
            if (
              [
                "ArrowDown",
                "ArrowUp",
                "ArrowLeft",
                "ArrowRight",
                "PageDown",
                "PageUp",
                "Home",
                "End",
              ].includes(event.key)
            ) {
              event.preventDefault();
              open();
            }
          }}
          onClick={open}
          data-opening={opening}
        >
          <span className="stationery">
            <span className="folds" aria-hidden="true">
              <span
                className="kraft"
                onAnimationEnd={() => dialog.current?.close()}
              >
                <span />
                <span />
              </span>
              <span className="charcoal" />
            </span>
            <span className="wax">
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="40" cy="52" r="18" />
                <circle cx="60" cy="52" r="18" />
                <path d="M35 32l5-6 5 6-5 3z" />
              </svg>
            </span>
            {!opening && (
              <span className="letter-caption">
                <span className="script block">{names}</span>
                <span className="label">Tap or swipe to open</span>
              </span>
            )}
          </span>
        </button>
      </dialog>
      {children}
      <button
        className="label mt-6 block mx-auto p-4"
        onClick={() => dialog.current?.showModal()}
      >
        Replay invitation
      </button>
    </>
  );
}
