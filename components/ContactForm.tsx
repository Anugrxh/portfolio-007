"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  User,
  Mail,
  MessageSquare,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        throw new Error(data.error || "Something went wrong");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong",
      );
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="clay flex flex-col items-center justify-center px-6 py-14 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 12,
                delay: 0.15,
              }}
            >
              <CheckCircle2
                size={72}
                className="mb-5 text-accent-tertiary"
                strokeWidth={1.6}
              />
            </motion.div>
            <h3 className="font-display text-2xl font-semibold text-text-primary md:text-3xl">
              Message sent!
            </h3>
            <p className="mt-2 text-text-secondary">
              I&apos;ll get back to you soon.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            className="clay space-y-5 p-6 md:p-8"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FieldShell
                label="Your name"
                icon={<User size={18} strokeWidth={1.7} />}
              >
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status === "sending"}
                  placeholder="Ada Lovelace"
                  minLength={2}
                  maxLength={100}
                  className="w-full bg-transparent py-2 pl-9 pr-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none disabled:opacity-50"
                />
              </FieldShell>

              <FieldShell
                label="Your email"
                icon={<Mail size={18} strokeWidth={1.7} />}
              >
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status === "sending"}
                  placeholder="ada@example.com"
                  className="w-full bg-transparent py-2 pl-9 pr-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none disabled:opacity-50"
                />
              </FieldShell>
            </div>

            <FieldShell
              label="Your message"
              icon={<MessageSquare size={18} strokeWidth={1.7} />}
              align="top"
            >
              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                disabled={status === "sending"}
                placeholder="Let's build something together..."
                minLength={10}
                maxLength={1000}
                className="w-full resize-none bg-transparent py-2 pl-9 pr-2 text-sm leading-relaxed text-text-primary placeholder:text-text-muted focus:outline-none disabled:opacity-50"
              />
            </FieldShell>

            <div className="relative pt-1">
              <AnimatePresence>
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mb-3 flex items-center justify-center gap-2 text-xs font-medium text-accent-secondary"
                  >
                    <AlertCircle size={14} />
                    {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={status === "sending"}
                className="clay-button group inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-text-primary disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <Loader2
                      size={16}
                      className="animate-spin text-accent-primary"
                    />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <Send
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function FieldShell({
  label,
  icon,
  align = "center",
  children,
}: {
  label: string;
  icon: React.ReactNode;
  align?: "center" | "top";
  children: React.ReactNode;
}) {
  return (
    <label className="group block text-left">
      <span className="mb-2 ml-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-text-muted">
        {label}
      </span>
      <div className="clay-inset relative px-3 py-1">
        <span
          className={`pointer-events-none absolute left-3 ${align === "top" ? "top-3" : "top-1/2 -translate-y-1/2"} text-text-muted transition-colors group-focus-within:text-accent-primary`}
        >
          {icon}
        </span>
        {children}
      </div>
    </label>
  );
}
