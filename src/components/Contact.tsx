"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { sendContactEmail } from "@/app/actions";
import { SpotlightCard } from "@/components/SpotlightCard";
import { portfolioData } from "@/data/portfolio";

interface ToastState {
  type: "success" | "error";
  message: string;
}

export function Contact() {
  const { contact, personal } = portfolioData;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [toast, setToast] = useState<ToastState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isPending, startTransition] = useTransition();

  const validateClient = () => {
    const errors: typeof fieldErrors = {};
    if (name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      errors.message = "Please enter a message (at least 10 characters).";
    }
    return errors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setToast(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setToast({
        type: "error",
        message: "Please fix the highlighted fields before sending.",
      });
      return;
    }

    setFieldErrors({});

    startTransition(async () => {
      const result = await sendContactEmail({
        name,
        email,
        subject,
        message,
      });

      if (result.status === "success") {
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setFieldErrors({});
        setToast({ type: "success", message: result.message });
      } else {
        setFieldErrors(result.fieldErrors ?? {});
        setToast({ type: "error", message: result.message });
      }
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setToast({
        type: "error",
        message: `Unable to copy automatically. Email: ${personal.email}`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-slate-900/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            {contact.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
            {contact.title}
          </h2>
          <p className="mt-3 text-base text-slate-400 sm:text-lg">
            {contact.subtitle}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="space-y-4 lg:col-span-5"
          >
            <SpotlightCard className="p-6 backdrop-blur-sm">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Direct Email
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <a
                  href={`mailto:${personal.email}`}
                  className="truncate text-base font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  {personal.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>

            <div className="space-y-3">
              {contact.directLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 px-5 py-3.5 backdrop-blur-sm transition-all hover:translate-x-1 hover:border-emerald-500/50 hover:bg-slate-900"
                >
                  <div>
                    <p className="font-mono text-xs text-slate-500">
                      {link.label}
                    </p>
                    <p className="text-sm font-medium text-slate-200 transition-colors group-hover:text-emerald-400">
                      {link.value}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 backdrop-blur-sm sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                    Quick Topic
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {contact.subjectPresets.map((preset) => {
                      const active = subject === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setSubject(preset)}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                            active
                              ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                              : "border-slate-800 bg-slate-950/70 text-slate-400 hover:border-emerald-500/40 hover:text-slate-200"
                          }`}
                        >
                          {preset}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Subject{" "}
                    <span className="font-normal text-slate-500">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="QA / Software Support opportunity"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Message
                    </label>
                    <span className="font-mono text-[11px] text-slate-500">
                      {message.length}/3000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    maxLength={3000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, team, or project..."
                    className="w-full resize-y rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {isPending ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {toast && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                      toast.type === "success"
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                        : "border-rose-500/40 bg-rose-500/10 text-rose-300"
                    }`}
                  >
                    {toast.type === "success" ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{toast.message}</span>
                  </div>
                )}
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className={`fixed right-4 bottom-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border px-4 py-3.5 shadow-2xl backdrop-blur-lg sm:right-6 sm:bottom-6 ${
              toast.type === "success"
                ? "border-emerald-500/50 bg-slate-900/95 text-emerald-300"
                : "border-rose-500/50 bg-slate-900/95 text-rose-300"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0"
                aria-hidden="true"
              />
            )}
            <p className="flex-1 text-sm text-slate-100">{toast.message}</p>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="text-slate-400 transition-colors hover:text-slate-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
