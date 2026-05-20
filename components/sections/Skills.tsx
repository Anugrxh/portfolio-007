"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { useInViewMount } from "@/hooks/useInViewMount";
import {
  categoryMeta,
  projects,
  skills as allSkills,
  type Skill,
  type SkillCategory,
} from "@/lib/data";

const SkillsGalaxy = dynamic(
  () => import("@/components/three/SkillsGalaxy"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="skeleton h-64 w-64 rounded-full" />
      </div>
    ),
  },
);

const categories: SkillCategory[] = [
  "language",
  "framework",
  "database",
  "cloud",
  "optimization",
];

export default function Skills() {
  const [selected, setSelected] = useState<Skill | null>(null);
  const [galaxyRef, galaxyMounted, galaxyInView] =
    useInViewMount<HTMLDivElement>();

  const related = selected
    ? projects.filter((p) =>
        p.stack.some((s) =>
          s.toLowerCase().includes(selected.name.toLowerCase()),
        ),
      )
    : [];

  return (
    <section
      id="skills"
      className="scroll-snap-section relative isolate overflow-hidden py-24 md:py-32"
    >
      <div
        className="mesh-blob mesh-mint float-slower"
        style={{ width: 400, height: 400, top: 100, right: -100 }}
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionTitle
          eyebrow="Tech Stack"
          title="A galaxy of tools I reach for."
          subtitle="Drag to spin · Click a tag to see related projects. Color-coded by domain — indigo for languages, pink for frameworks, mint for cloud, amber for databases."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* 3D Galaxy */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="clay relative h-[420px] overflow-hidden md:h-[520px] lg:col-span-3"
            ref={galaxyRef}
          >
            {galaxyMounted && (
              <SkillsGalaxy
                selected={selected?.name ?? null}
                onSelect={setSelected}
                active={galaxyInView}
              />
            )}
            <div className="pointer-events-none absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.16em] text-text-muted">
              Drag · Click
            </div>
          </motion.div>

          {/* Side panel */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.name}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.35 }}
                  className="clay p-6 md:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className="inline-block rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
                        style={{
                          background: categoryMeta[selected.category].hex,
                        }}
                      >
                        {categoryMeta[selected.category].label}
                      </span>
                      <h3 className="font-display mt-3 text-3xl text-text-primary">
                        {selected.name}
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelected(null)}
                      aria-label="Close"
                      className="clay-sm flex h-9 w-9 items-center justify-center rounded-full"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                    {related.length > 0
                      ? `Used across ${related.length} project${related.length > 1 ? "s" : ""}:`
                      : "Part of my everyday toolkit — used across production work at Snapshare AI and Luminar Technolab."}
                  </p>

                  {related.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {related.map((p) => (
                        <li key={p.id}>
                          <a
                            href={`#projects`}
                            className="clay-sm flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm text-text-primary transition-transform hover:-translate-y-0.5"
                          >
                            <span className="font-medium">{p.title}</span>
                            <span className="text-xs text-text-muted">
                              {p.blurb}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="clay-sm flex h-full min-h-[260px] flex-col items-center justify-center gap-2 p-8 text-center"
                >
                  <span className="font-display text-2xl text-text-primary">
                    Pick a tag
                  </span>
                  <span className="text-sm text-text-muted">
                    The galaxy reveals the projects behind each technology.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Grouped chip grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {categories.map((cat) => {
            const meta = categoryMeta[cat];
            const items = allSkills.filter((s) => s.category === cat);
            return (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className="clay p-6"
              >
                <div className="mb-4 flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: meta.hex }}
                  />
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-text-secondary">
                    {meta.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <button
                      key={s.name}
                      onClick={() => setSelected(s)}
                      className="clay-sm rounded-full px-3.5 py-1.5 text-xs font-medium text-text-primary transition-transform hover:-translate-y-0.5"
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
