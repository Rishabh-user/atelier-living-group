"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Camera } from "lucide-react";

import PhotoViewer from "@/components/PhotoViewer";
import type { ShowroomContent } from "@/content/cms/showroom";

type ShowroomDisplay = ShowroomContent["displays"]["items"][number];

/** One card per kitchen display. Click a photo to see that display's pictures. */
export default function DisplayGallery({ displays }: { displays: ShowroomDisplay[] }) {
  const [openSlug, setOpenSlug] = useState<number | null>(null);
  const [index, setIndex] = useState(0);
  const opener = useRef<HTMLElement | null>(null);

  const active = openSlug === null ? null : (displays[openSlug] ?? null);

  const count = active ? active.photos.length : 0;
  const close = () => {
    setOpenSlug(null);
    opener.current?.focus();
  };
  const step = (d: number) =>
    setIndex((i) => (count > 0 ? (i + d + count) % count : 0));

  return (
    <>
      <ul className="display-grid">
        {displays.map((display, i) => {
          const first = display.photos[0];
          return (
            <li key={`${display.slug}-${i}`} className="display-card">
              {first ? (
                <button
                  type="button"
                  className="display-frame project-zoom"
                  aria-label={`Enlarge photos of ${display.name}`}
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setIndex(0);
                    setOpenSlug(i);
                  }}
                >
                  <Image
                    src={first.image}
                    alt={first.alt || `${display.name} in the Poggenpohl showroom`}
                    width={first.width ?? 1800}
                    height={first.height ?? 1200}
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    loading="lazy"
                    unoptimized
                  />
                  {display.photos.length > 1 ? (
                    <span className="display-count">{display.photos.length} photos</span>
                  ) : null}
                </button>
              ) : (
                <div className="display-frame display-empty" aria-label={`${display.name}: photo coming soon`}>
                  <Camera aria-hidden="true" />
                  <span>Photo coming soon</span>
                </div>
              )}
              <p className="display-name">
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {display.name}
              </p>
              {display.caption ? <p className="display-caption">{display.caption}</p> : null}
            </li>
          );
        })}
      </ul>

      {active && active.photos.length ? (
        <PhotoViewer
          images={active.photos.map((photo, i) => ({
            src: photo.image,
            alt: photo.alt || `${active.name}, photo ${i + 1}`,
            width: photo.width ?? 1800,
            height: photo.height ?? 1200,
          }))}
          index={index}
          title={active.name}
          onClose={close}
          onStep={step}
        />
      ) : null}
    </>
  );
}
