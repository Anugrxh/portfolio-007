"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/Brands";
import { personal } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import { useInViewMount } from "@/hooks/useInViewMount";

const PaperPlanes = dynamic(
  () => import("@/components/three/PaperPlanes"),
  { ssr: false, loading: () => null },
);

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [planesRef, planesMounted, planesInView] =
    useInViewMount<HTMLDivElement>();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden py-24 md:py-32"
    >
      {/* 3D paper planes drifting in background */}
      <div
        ref={planesRef}
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
      >
        {planesMounted && <PaperPlanes active={planesInView} />}
      </div>

      <div
        className="mesh-blob mesh-indigo float-slow"
        style={{ width: 480, height: 480, top: -60, left: -100 }}
      />
      <div
        className="mesh-blob mesh-pink float-slower"
        style={{ width: 440, height: 440, bottom: -100, right: -100 }}
      />

      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="clay relative overflow-hidden p-8 text-center md:p-14"
        >
          <span className="clay-sm inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-text-secondary">
            <span className="pulse-dot" />
            Open to opportunities
          </span>
          <h2 className="font-display h-section mt-5 text-text-primary">
            Let&apos;s build something
            <span className="block text-gradient-shimmer">unfair-good.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-text-secondary">
            I&apos;m always up for collaborations on AI-powered products,
            cloud-native systems and ambitious side-quests. Drop a line — I
            answer fast.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${personal.email}`}
              className="clay-button group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-text-primary"
            >
              <Mail className="h-4 w-4" />
              {personal.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-text-primary"
              aria-label="Copy email"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-accent-tertiary" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy
                </>
              )}
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <SocialIconLink
              href={personal.github}
              label="GitHub"
              Icon={GithubIcon}
            />
            <SocialIconLink
              href={personal.linkedin}
              label="LinkedIn"
              Icon={LinkedinIcon}
            />
          </div>

          <div className="mt-8 text-xs text-text-muted">
            Or call · {personal.phone} · {personal.location}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="mt-12 md:mt-16"
        >
          <div className="mb-6 text-center">
            <span className="clay-sm inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-text-secondary">
              <Mail className="h-3.5 w-3.5" />
              Or send a message
            </span>
          </div>
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}

function SocialIconLink({
  href,
  label,
  Icon,
}: {
  href: string;
  label: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ rotate: [-2, 2, -1, 0], y: -3 }}
      transition={{ duration: 0.6 }}
      className="clay-button flex h-14 w-14 items-center justify-center rounded-2xl"
    >
      <Icon className="h-5 w-5 text-text-primary" />
    </motion.a>
  );
}
