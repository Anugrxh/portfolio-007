"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { experiences } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 60%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="scroll-snap-section relative isolate overflow-hidden py-24 md:py-32"
    >
      <div
        className="mesh-blob mesh-indigo float-slow"
        style={{ width: 380, height: 380, top: 80, left: -120, opacity: 0.35 }}
      />

      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <SectionTitle
          eyebrow="Experience"
          title="A short, deliberate path so far."
          subtitle="From a Django shop in Kochi to a remote-first AI startup in Bangalore — every role tightened the loop between idea and production."
        />

        <div
          ref={containerRef}
          className="relative pl-8 md:pl-12"
          style={{ ["--dot-x" as string]: "0.875rem" }}
        >
          {/* Animated connector line */}
          <div className="absolute left-3 top-0 h-full w-0.5 overflow-hidden rounded-full bg-black/5 md:left-5">
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: "top" }}
              className="h-full w-full origin-top bg-gradient-to-b from-accent-primary via-accent-secondary to-accent-tertiary"
            />
          </div>

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <TimelineCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[number];
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="relative"
    >
      {/* Dot on the timeline */}
      <span
        aria-hidden
        className={cn(
          "absolute -left-[1.625rem] top-7 flex h-4 w-4 items-center justify-center rounded-full md:-left-[1.875rem]",
          exp.current
            ? "bg-accent-tertiary"
            : "bg-white ring-2 ring-accent-primary/30",
        )}
      >
        {exp.current && (
          <span className="pulse-dot" style={{ position: "absolute" }} />
        )}
      </span>

      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "clay clay-hover group block w-full p-6 text-left md:p-8",
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">
              <span>
                {exp.start} — {exp.end}
              </span>
              {exp.current && (
                <span className="rounded-full bg-accent-tertiary/15 px-2 py-0.5 text-accent-tertiary">
                  Current
                </span>
              )}
            </div>
            <h3 className="font-display mt-2 text-2xl text-text-primary md:text-3xl">
              {exp.title}
            </h3>
            <p className="mt-1 text-sm text-text-secondary">
              <span className="font-medium text-text-primary">
                {exp.company}
              </span>{" "}
              · {exp.location}
            </p>
          </div>
          <span
            className={cn(
              "clay-sm flex h-9 w-9 items-center justify-center rounded-full transition-transform",
              open && "rotate-180",
            )}
          >
            <ChevronDown className="h-4 w-4 text-text-secondary" />
          </span>
        </div>

        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-text-secondary">
            {exp.bullets.map((b, j) => (
              <li key={j} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-accent-primary"
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {exp.stack.map((s) => (
            <span
              key={s}
              className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-text-secondary shadow-sm"
            >
              {s}
            </span>
          ))}
        </div>
      </button>
    </motion.div>
  );
}
