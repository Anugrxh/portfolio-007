"use client";

import { motion } from "framer-motion";
import { Award, Code, Sparkles, Trophy } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { achievements } from "@/lib/data";

const iconMap = {
  trophy: Trophy,
  award: Award,
  sparkles: Sparkles,
  code: Code,
} as const;

export default function Achievements() {
  return (
    <section className="relative isolate overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionTitle
          eyebrow="Wins & certs"
          title="Trophies on the shelf."
        />

        <div className="no-scrollbar -mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
          <div className="flex min-w-max gap-5 md:grid md:min-w-0 md:grid-cols-4">
            {achievements.map((a, i) => {
              const Icon = iconMap[a.icon];
              return (
                <motion.article
                  key={a.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="glass clay-hover group flex w-72 shrink-0 flex-col gap-3 rounded-3xl p-6 md:w-auto"
                >
                  <span className="clay-sm flex h-12 w-12 items-center justify-center rounded-2xl">
                    <Icon className="h-5 w-5 text-accent-primary" />
                  </span>
                  <h3 className="font-display text-xl text-text-primary">
                    {a.title}
                  </h3>
                  <p className="text-sm text-text-secondary">{a.detail}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
