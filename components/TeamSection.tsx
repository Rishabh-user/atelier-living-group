import Image from "next/image";

import Reveal from "@/components/Reveal";

export type TeamSectionMember = { name: string; title: string; email?: string; photo?: string; bio: string };

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** "Our Team" on /about: headshot, title and a short bio for each person. */
export default function TeamSection({
  eyebrow,
  heading,
  members,
}: {
  eyebrow: string;
  heading: string;
  members: TeamSectionMember[];
}) {
  return (
    <section className="team section-pad" id="team" aria-label="Our team">
      <div className="shell">
        <Reveal>
          <div className="section-heading">
            <p className="eyebrow dark">{eyebrow}</p>
            <h2>{heading}</h2>
          </div>
        </Reveal>
        <ul className="team-grid">
          {members.map((rawPerson, i) => {
            const person = { ...rawPerson, bio: rawPerson.bio.split("\n").map((p) => p.trim()).filter(Boolean) };
            return (
            <Reveal as="li" key={`${person.name}-${i}`} delay={(i % 2) * 80} className="team-card">
              {person.photo ? (
                <Image
                  className="team-photo"
                  src={person.photo}
                  alt={`${person.name}, ${person.title}`}
                  width={800}
                  height={1200}
                  sizes="(max-width: 700px) 96px, 190px"
                />
              ) : (
                <div className="team-photo team-photo-empty" role="img" aria-label={`Photo of ${person.name} coming soon`}>
                  <span aria-hidden="true">{initials(person.name)}</span>
                </div>
              )}
              <div className="team-head">
                <h3>{person.name}</h3>
                <p className="team-title">{person.title}</p>
                {person.email ? (
                  <a className="team-mail" href={`mailto:${person.email}`} aria-label={`Send an email to ${person.name}`}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="1.5" />
                      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
                    </svg>
                    <span className="team-mail-text">
                      <small>Email {person.name.split(" ")[0]}</small>
                      <b>{person.email}</b>
                    </span>
                  </a>
                ) : null}
              </div>
              {person.bio.length > 0 ? (
                <div className="team-bio-wrap">
                  {person.bio.map((paragraph) => (
                    <p key={paragraph} className="team-bio">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : null}
            </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
