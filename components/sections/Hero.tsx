"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mouse } from "lucide-react";
import { personal } from "@/lib/data";
import { useInViewMount } from "@/hooks/useInViewMount";

const HeroOrb = dynamic(() => import("@/components/three/HeroOrb"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="skeleton h-64 w-64 rounded-full" />
    </div>
  ),
});

export default function Hero() {
  const [orbRef, orbMounted, orbInView] = useInViewMount<HTMLDivElement>();

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24"
    >
      {/* Gradient mesh blobs */}
      <div
        className="mesh-blob mesh-indigo float-slow"
        style={{
          width: 520,
          height: 520,
          top: -120,
          left: -120,
        }}
      />
      <div
        className="mesh-blob mesh-pink float-slower"
        style={{
          width: 480,
          height: 480,
          top: 200,
          right: -160,
        }}
      />
      <div
        className="mesh-blob mesh-mint float-slow"
        style={{
          width: 420,
          height: 420,
          bottom: -120,
          left: "30%",
          opacity: 0.35,
        }}
      />

      {/* Full-section 3D canvas — spans the entire hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.2,
          ease: [0.34, 1.56, 0.64, 1],
          delay: 0.1,
        }}
        className="pointer-events-none absolute inset-0 z-0 md:pointer-events-auto"
        aria-hidden
        ref={orbRef}
      >
        {orbMounted && <HeroOrb active={orbInView} />}
      </motion.div>

      {/* Soft left-side gradient so headline text stays legible on mobile and
          partially on desktop without hiding the animation. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to right, rgba(250,250,250,0.78) 0%, rgba(250,250,250,0.5) 30%, rgba(250,250,250,0) 60%)",
        }}
      />

      {/* Copy overlay */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-text-secondary"
          >
            <span className="pulse-dot" />
            <span>
                {personal.role} <br />
              @ {personal.company}
            </span>
          </motion.span>

          <motion.h1
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="font-display h-display mt-6 text-text-primary"
          >
            Hi, I&apos;m <span className="text-gradient-shimmer">Anugrah M V</span>
            <span className="block text-text-primary/90">
              I build AI-powered,
            </span>
            <span className="block">
              <span className="text-gradient-shimmer">cloud-native</span>{" "}
              systems.
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg"
          >
            Full Stack Engineer with deep experience across React, Next.js,
            FastAPI, AWS and Docker. I ship scalable APIs, AI integrations and
            cloud-native deployments — and obsess over performance and DX.
          </motion.p>

          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#projects"
              className="clay-button group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-text-primary"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={personal.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-text-primary transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-12 flex items-center gap-2 text-xs text-text-muted"
          >
            <Mouse className="h-4 w-4 animate-bounce" />
            <span className="tracking-wide uppercase">Scroll to explore</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
