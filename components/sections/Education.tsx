"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { useInViewMount } from "@/hooks/useInViewMount";
import { education } from "@/lib/data";

const EducationOrbit = dynamic(
  () => import("@/components/three/EducationOrbit"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="skeleton h-40 w-40 rounded-full" />
      </div>
    ),
  },
);

export default function Education() {
  const [orbitRef, orbitMounted, orbitInView] =
    useInViewMount<HTMLDivElement>();

  return (
    <section
      id="education"
      className="scroll-snap-section relative isolate overflow-hidden py-24 md:py-32"
    >
      <div
        className="mesh-blob mesh-mint float-slower"
        style={{
          width: 420,
          height: 420,
          top: 120,
          right: -140,
          opacity: 0.3,
        }}
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionTitle
          eyebrow="Education"
          title="Academics that actually map to what I build."
          subtitle="A computing track from BCA through MCA — each step deepened the systems and engineering side of how I work today."
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-12">
          {/* 3D accent */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2"
          >
            <div className="clay relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center overflow-hidden p-4">
              <div
                aria-hidden
                className="absolute inset-6 rounded-[36px]"
                style={{
                  background:
                    "conic-gradient(from 220deg, #10B981, #6366F1, #EC4899, #F59E0B, #10B981)",
                  filter: "blur(36px)",
                  opacity: 0.4,
                }}
              />
              <div ref={orbitRef} className="relative h-full w-full">
                {orbitMounted && <EducationOrbit active={orbitInView} />}
              </div>
            </div>
          </motion.div>

          {/* Education cards */}
          <div className="md:col-span-3">
            <ol className="space-y-5">
              {education.map((e, i) => (
                <motion.li
                  key={e.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="clay clay-hover relative p-6 md:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="clay-sm flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
                        <GraduationCap className="h-5 w-5 text-accent-primary" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-secondary">
                          <span>
                            {e.start === "—" ? e.end : `${e.start} — ${e.end}`}
                          </span>
                          {e.current && (
                            <span className="rounded-full bg-accent-tertiary/15 px-2 py-0.5 text-accent-tertiary">
                              Current
                            </span>
                          )}
                        </div>
                        <h3 className="font-display mt-2 text-xl text-text-primary md:text-2xl">
                          {e.degree}
                        </h3>
                        {e.field && (
                          <p className="mt-0.5 text-sm text-text-secondary">
                            {e.field}
                          </p>
                        )}
                        <p className="mt-1 text-sm text-text-secondary">
                          <span className="font-medium text-text-primary">
                            {e.institution}
                          </span>
                          {e.department && <> · {e.department}</>}
                        </p>
                      </div>
                    </div>

                    <div className="clay-sm flex flex-col items-end rounded-2xl px-4 py-2">
                      <span className="font-display text-2xl text-text-primary">
                        {e.score}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-text-muted">
                        {e.scoreLabel}
                      </span>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
