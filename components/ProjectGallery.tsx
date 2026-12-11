"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

import PhotoViewer from "@/components/PhotoViewer";
import Reveal from "@/components/Reveal";
import type { WorkProject } from "@/content/cms/our-work-kitchens";

/** Turns a web address in a credit (www.example.com, example.com) into a link. */
function credit(text: string) {
  return text.split("|").map((part, i) => {
    const t = part.trim();
    const isSite = /^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(t);
    return (
      <span key={i}>
        {i > 0 ? <span className="credit-sep"> · </span> : null}
        {isSite ? (
          <a href={`https://${t.replace(/^https?:\/\//, "")}`} target="_blank" rel="noopener noreferrer">
            {t.replace(/^www\./i, "")}
          </a>
        ) : (
          t
        )}
      </span>
    );
  });
}

export default function ProjectGallery({
  project,
  index,
}: {
  project: WorkProject;
  index?: number;
}) {
  const images = project.photos;
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const alt = (i: number) =>
    images[i]?.alt ||
    `${project.title}: Poggenpohl kitchen, ${i === 0 ? "main view" : `view ${i + 1}`}`;

  const show = (i: number, el: HTMLElement) => {
    opener.current = el;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) =>
      setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  const [lead, ...rest] = images;

  return (
    <article className="project" id={project.slug || undefined}>
      <Reveal className="project-intro">
        {index === undefined ? null : (
          <span className="project-num" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <div>
          {project.place ? <p className="project-place">{project.place}</p> : null}
          <h3>{project.title}</h3>
          {project.credits?.length || project.photography ? (
            <dl className="project-credits">
              {project.credits?.map((credit) => (
                <div key={`${credit.role}-${credit.name}`}>
                  <dt>{credit.role}</dt>
                  <dd>{credit.name}</dd>
                </div>
              ))}
              {project.photography ? (
                <div>
                  <dt>Photography</dt>
                  <dd>{credit(project.photography)}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          {project.description ? <p className="project-copy">{project.description}</p> : null}
        </div>
      </Reveal>
      <div className="project-gallery">
        {lead ? (
          <button
            type="button"
            className="project-lead-wrap project-zoom"
            aria-label={`Enlarge photo: ${alt(0)}`}
            onClick={(e) => show(0, e.currentTarget)}
          >
            <Image
              className="project-lead"
              src={lead.image}
              alt={alt(0)}
              width={lead.width ?? 1800}
              height={lead.height ?? 1200}
              sizes="(max-width: 900px) 100vw, 1100px"
              unoptimized
            />
          </button>
        ) : null}
        <ul className="project-grid" data-count={rest.length}>
          {rest.map((image, i) => (
            <li key={`${image.image}-${i}`}>
              <button
                type="button"
                className="project-zoom"
                aria-label={`Enlarge photo: ${alt(i + 1)}`}
                onClick={(e) => show(i + 1, e.currentTarget)}
              >
                <Image
                  src={image.image}
                  alt={alt(i + 1)}
                  width={image.width ?? 1800}
                  height={image.height ?? 1200}
                  sizes="(max-width: 700px) 100vw, 33vw"
                  loading="lazy"
                  unoptimized
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null ? (
        <PhotoViewer
          images={images.map((image, i) => ({
            src: image.image,
            alt: alt(i),
            width: image.width ?? 1800,
            height: image.height ?? 1200,
          }))}
          index={open}
          title={project.title}
          onClose={close}
          onStep={step}
        />
      ) : null}
    </article>
  );
}
