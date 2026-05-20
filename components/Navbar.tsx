"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Desktop floating glass pill */}
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 left-1/2 z-50 hidden -translate-x-1/2 md:block"
      >
        <nav
          aria-label="Primary"
          className={cn(
            "glass flex items-center gap-1 rounded-3xl px-3 py-2 transition-all duration-500",
            scrolled ? "shadow-xl" : "shadow-md",
          )}
          style={{ borderRadius: 24 }}
        >
          <a
            href="#top"
            className="group flex items-center rounded-2xl px-3 py-1.5 text-sm font-semibold tracking-tight"
            aria-label="Home — Anugrah M V"
          >
            <span className="text-text-primary">Anugrah M V</span>
          </a>

          <span className="mx-1 h-5 w-px bg-black/10" />

          <ul className="flex items-center gap-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <MagneticLink
                  href={link.href}
                  label={link.label}
                  active={active === link.href}
                />
              </li>
            ))}
          </ul>

          <span className="mx-1 h-5 w-px bg-black/10" />

          <a
            href="#contact"
            className="clay-button rounded-full px-4 py-1.5 text-sm font-medium text-text-primary"
          >
            Let&apos;s talk
          </a>
        </nav>
      </motion.header>

      {/* Mobile floating glass orb */}
      <motion.button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 220, damping: 18 }}
        whileTap={{ scale: 0.92 }}
        className="glass-strong fixed top-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full md:hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6 text-text-primary" />
            </motion.span>
          ) : (
            <motion.span
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="h-6 w-6 text-text-primary" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Mobile full-screen liquid glass menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-white/40 backdrop-blur-2xl backdrop-saturate-150" />
            <motion.nav
              aria-label="Mobile"
              className="relative flex h-full flex-col items-center justify-center gap-6 px-8"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * i, duration: 0.4 }}
                  className="font-display text-5xl tracking-tight text-text-primary"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setOpen(false)}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.06 * navLinks.length, duration: 0.4 }}
                className="clay-button mt-4 rounded-full px-7 py-3 text-base font-medium"
              >
                Let&apos;s talk
              </motion.a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MagneticLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <motion.a
      href={href}
      data-active={active}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className="nav-link relative inline-block rounded-xl px-3 py-1.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
    >
      {label}
    </motion.a>
  );
}
