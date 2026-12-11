"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

import PhotoViewer from "@/components/PhotoViewer";
import type { RoomPhoto } from "@/content/cms/our-work-other-rooms";

/** A grid of evenly cropped tiles; each opens the full photo in the viewer. */
export default function RoomGallery({ title, photos }: { title: string; photos: RoomPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const show = (i: number, el: HTMLElement) => {
    opener.current = el;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  return (
    <>
      <ul className="room-grid">
        {photos.map((photo, i) => (
          <li key={`${photo.image}-${i}`}>
            <button
              type="button"
              className="project-zoom"
              aria-label={`Enlarge photo: ${photo.alt}`}
              onClick={(e) => show(i, e.currentTarget)}
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                width={photo.width ?? 1600}
                height={photo.height ?? 1200}
                sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"
                loading="lazy"
                unoptimized
              />
            </button>
          </li>
        ))}
      </ul>

      {open !== null ? (
        <PhotoViewer
          images={photos.map((p) => ({
            src: p.image,
            alt: p.alt,
            width: p.width ?? 1600,
            height: p.height ?? 1200,
          }))}
          index={open}
          title={title}
          onClose={close}
          onStep={step}
        />
      ) : null}
    </>
  );
}
