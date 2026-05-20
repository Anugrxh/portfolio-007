"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Counter from "@/components/Counter";
import SectionTitle from "@/components/SectionTitle";
import { useInViewMount } from "@/hooks/useInViewMount";

const AboutShape = dynamic(() => import("@/components/three/AboutShape"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="skeleton h-56 w-56 rounded-full" />
    </div>
  ),
});

const stats = [
  { value: 8.78, decimals: 2, suffix: "", label: "MCA CGPA" },
  { value: 1, decimals: 0, suffix: "+", label: "Years experience" },
  { value: 15, decimals: 0, suffix: "+", label: "AI projects shipped" },
  { value: 1, decimals: 0, suffix: "", label: "Hackathon win" },
];

export default function About() {
  const [shapeRef, shapeMounted, shapeInView] =
    useInViewMount<HTMLDivElement>();

  return (
    <section
      id="about"
      className="scroll-snap-section relative isolate py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionTitle
          eyebrow="About"
          title="Engineer at the seam of AI, cloud and craft."
          subtitle="Currently an Associate Full Stack Engineer at Snapshare AI. I love shipping production systems where the bottleneck moves between frontend perf, API latency, and infra design — and getting every one of them right."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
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
                    "conic-gradient(from 120deg, #6366F1, #EC4899, #10B981, #F59E0B, #6366F1)",
                  filter: "blur(32px)",
                  opacity: 0.45,
                }}
              />
              <div ref={shapeRef} className="relative h-full w-full">
                {shapeMounted && <AboutShape active={shapeInView} />}
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-3"
          >
            <div className="clay p-8 md:p-10">
              <div className="space-y-4 text-base leading-relaxed text-text-secondary">
                <p>
                  I&apos;m a Full Stack Engineer who builds production-grade
                  systems end-to-end — React/Next.js on the front, FastAPI &amp;
                  Django on the back, Docker + AWS in between. I take features
                  from a Linear ticket to a load-balanced container in EC2 with
                  CI/CD on every push.
                </p>
                <p>
                  At Snapshare AI, I cut React bundle size by ~40% and slashed
                  average API response time by 60% through Redis caching, DB
                  indexing and pagination. I won the regional{" "}
                  <span className="font-medium text-text-primary">
                    NASA Space Apps Hackathon
                  </span>{" "}
                  by shipping an exoplanet-classifying AI in 48 hours.
                </p>
                <p>
                  I care about the seams: where frontend perf meets API design,
                  where dev ergonomics meets deploy speed. The best systems
                  feel quiet — that&apos;s the bar.
                </p>
              </div>

              {/* Stats */}
              <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ y: 16, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                    className="clay-sm flex flex-col gap-1 p-4"
                  >
                    <span className="font-display text-3xl text-text-primary">
                      <Counter
                        value={s.value}
                        decimals={s.decimals}
                        suffix={s.suffix}
                      />
                    </span>
                    <span className="text-xs text-text-muted">{s.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
