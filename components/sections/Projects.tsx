"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/icons/Brands";
import SectionTitle from "@/components/SectionTitle";
import { projects, type Project } from "@/lib/data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-snap-section relative isolate overflow-hidden py-24 md:py-32"
    >
      <div
        className="mesh-blob mesh-pink float-slower"
        style={{ width: 460, height: 460, top: 0, right: -150, opacity: 0.35 }}
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionTitle
          eyebrow="Projects"
          title="Things I&rsquo;ve shipped end-to-end."
          subtitle="Each card is something I designed, built and deployed — not a tutorial, not a fork. Tilt them with your cursor."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 18,
  });
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 18,
  });
  const shineX = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);
  const shineY = useTransform(py, [-0.5, 0.5], ["0%", "100%"]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  const [c1, c2, c3] = project.gradient;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.06 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        rotateX: rotX,
        rotateY: rotY,
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      }}
      className="relative"
    >
      <div className="clay clay-hover group relative overflow-hidden p-6 md:p-8">
        {/* Gradient mesh background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background: `radial-gradient(circle at 20% 0%, ${c1}33, transparent 50%), radial-gradient(circle at 90% 80%, ${c2}33, transparent 55%), radial-gradient(circle at 50% 100%, ${c3}33, transparent 50%)`,
          }}
        />

        {/* Specular shine that follows cursor */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-60"
          style={{
            background: `radial-gradient(circle at ${shineX} ${shineY}, rgba(255,255,255,0.6), transparent 35%)`,
          }}
        />

        {/* Featured ribbon */}
        {project.featured && (
          <div
            className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow"
            style={{
              background:
                "linear-gradient(135deg, #F59E0B, #EC4899, #6366F1)",
            }}
          >
            <Sparkles className="h-3 w-3" />
            Featured
          </div>
        )}

        <div className="relative z-10" style={{ transform: "translateZ(40px)" }}>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-text-secondary">
            {project.blurb}
          </p>
          <h3 className="font-display mt-2 text-3xl text-text-primary md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-medium text-text-secondary shadow-sm backdrop-blur"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-button inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-text-primary"
                aria-label={`${project.title} on GitHub`}
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-text-primary"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
