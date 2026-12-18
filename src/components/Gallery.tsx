"use client";
import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Photo } from "@/types/wedding";
export default function Gallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const spread = useInView(grid, { once: true, amount: 0.65 });
  const [index, set] = useState(0);
  const move = (by: number) =>
    set((i) => (i + by + photos.length) % photos.length);
  return (
    <>
      <div
        ref={grid}
        className="snapshots grid grid-cols-2"
        data-stacked={photos.length === 4 && !spread}
      >
        {photos.map((p, i) => (
          <button
            key={p.src}
            className="overflow-hidden"
            onClick={() => {
              set(i);
              dialog.current?.showModal();
            }}
          >
            <Image
              {...p}
              alt={p.alt}
              width={720}
              height={1280}
              sizes="(min-width:768px) 25vw,50vw"
              className="aspect-[9/16] w-full object-contain transition-opacity hover:opacity-90"
            />
          </button>
        ))}
      </div>
      <dialog
        aria-label="Photo viewer"
        ref={dialog}
        className="m-auto text-base bg-transparent text-white backdrop:bg-black/90"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <button
          className="ml-auto block p-3"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <Image
          key={index}
          {...photos[index]}
          alt={photos[index].alt}
          width={1060}
          height={1484}
          unoptimized
          className="invite h-[70svh] w-[min(90vw,56svh)] object-contain"
        />
        <div className="flex items-center justify-between">
          <button
            className="p-3"
            aria-label="Previous"
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          {index + 1} / {photos.length}
          <button className="p-3" aria-label="Next" onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
      </dialog>
    </>
  );
}
