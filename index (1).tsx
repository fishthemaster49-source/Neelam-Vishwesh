import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArchiveShell } from "@/components/archive/ArchiveShell";
import { JournalCard } from "@/components/archive/JournalCard";
import { site } from "@/content/archive";
import { getFeatured } from "@/content/journal";
import journeyCover from "@/assets/journey-suit-01.jpeg.asset.json";
import { fitnessCover } from "@/content/fitness-photos";
import { fashionCover } from "@/content/fashion-photos";
import psychCard from "@/assets/psych-card.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neelam Vishwesh — Personal Journal" },
      {
        name: "description",
        content:
          "A personal journal exploring fitness, men's style, consumer psychology and marketing — discipline in form, curiosity in mind.",
      },
      { property: "og:title", content: "Neelam Vishwesh — Personal Journal" },
      {
        property: "og:description",
        content:
          "Physical discipline, personal style, human behaviour and the psychology behind everyday decisions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sections = [
  { index: "01", title: "My Journey", to: "/journey", image: journeyCover.url, alt: "Neelam in a suit outside the IIM Raipur campus", note: "A storybook road from school to IIM" },
  { index: "02", title: "Fitness & Fashion", to: "/fitness-fashion", image: fitnessCover, alt: "Training at the gym in a Gymshark shirt", note: "Training, outfits and colour notes" },
  { index: "03", title: "Paintings & Unsaid Stories", to: "/paintings-stories", image: null, alt: "", note: "Things easier painted than said" },
  { index: "04", title: "Psychology of Everything", to: "/psychology", image: psychCard, alt: "Editorial portrait by a window with striped shadows", note: "How people think, choose and buy" },
] as const;

function Index() {
  const [introOpen, setIntroOpen] = useState(false);
  const [introLeaving, setIntroLeaving] = useState(false);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("nv_intro")) setIntroOpen(true);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!introOpen) return;
    const leave = setTimeout(() => setIntroLeaving(true), 3200);
    const end = setTimeout(() => {
      setIntroOpen(false);
      try {
        sessionStorage.setItem("nv_intro", "1");
      } catch {
        /* ignore */
      }
    }, 4400);
    return () => {
      clearTimeout(leave);
      clearTimeout(end);
    };
  }, [introOpen]);

  return (
    <>
      <ArchiveShell>
        <section className="flex h-[calc(100svh-5rem)] min-h-[520px] flex-col gap-1.5 p-1.5 md:flex-row md:gap-2 md:p-2">
          {sections.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              aria-label={s.title}
              className="group relative min-h-0 flex-1 overflow-hidden bg-muted transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:flex-[1.6]"
            >
              {s.image ? (
                <img src={s.image} alt={s.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] motion-safe:group-hover:scale-105" />
              ) : (
                <div className="grain absolute inset-0 bg-secondary" />
              )}
              {s.image && <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent dark:from-background/80" />}
              <div className={`absolute inset-x-0 bottom-0 p-5 md:p-6 ${s.image ? "text-background dark:text-foreground" : "text-foreground"}`}>
                <span className="mono text-[10px] tracking-[0.3em] opacity-70">{s.index}</span>
                <h2 className="mt-2 font-serif text-2xl font-light uppercase leading-tight tracking-[0.06em] md:text-3xl">{s.title}</h2>
                <p className="mono mt-2 max-h-0 overflow-hidden text-[10px] uppercase tracking-[0.25em] opacity-0 transition-all duration-500 group-hover:max-h-10 group-hover:opacity-80">
                  {s.note} →
                </p>
              </div>
            </Link>
          ))}
        </section>

        {/* Opening statement — nothing but the two words */}
        <section className="border-b border-border">
          <div className="mx-auto w-full max-w-5xl px-5 pt-24 pb-16 sm:px-10 md:pt-36 md:pb-24">
            <h1 className="font-serif text-5xl font-light leading-[1.1] tracking-[0.06em] uppercase sm:text-7xl">
              Discipline
              <span className="text-gold"> · </span>
              Curiosity
            </h1>
          </div>
        </section>

        {/* Introduction */}
        <section className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-10 md:py-24">
          <p className="mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            Introduction
          </p>
          <p className="mt-6 max-w-3xl font-serif text-2xl font-light leading-relaxed text-foreground/80 sm:text-3xl">
            I am interested in the things that shape how we live, think, choose
            and present ourselves — from physical discipline and personal style
            to consumer psychology and marketing. This space documents the ideas,
            habits and observations I continue to explore.
          </p>
        </section>

        {/* Selected writing */}
        <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-10 md:py-28">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-6">
            <h2 className="font-serif text-3xl font-light tracking-[0.08em] uppercase">
              Selected writing
            </h2>
            <p className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Notes &amp; essays
            </p>
          </div>
          <div className="mt-12 grid gap-14 md:grid-cols-3 md:gap-8">
            {getFeatured(3).map((a) => (
              <JournalCard key={a.slug} article={a} />
            ))}
          </div>
        </section>

        {/* Philosophy */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-10 md:py-28">
            <p className="mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
              A working principle
            </p>
            <p className="mt-7 font-serif text-2xl font-light italic leading-snug text-foreground/85 sm:text-3xl">
              “Discipline in how I live. Curiosity in how I think.”
            </p>
          </div>
        </section>

      </ArchiveShell>

      {introOpen && (
        <div
          className={`fixed inset-0 z-[60] flex items-center justify-center bg-background transition-opacity duration-[1200ms] ${
            introLeaving ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <p className="font-serif text-2xl font-light tracking-[0.34em] uppercase opacity-0 motion-safe:animate-[slow-fade_2400ms_ease-out_forwards] sm:text-4xl">
            {site.name}
          </p>
        </div>
      )}
    </>
  );
}
