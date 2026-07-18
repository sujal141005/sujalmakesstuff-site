"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { ButtonLink, Button } from "@/components/ui/button";

function InstagramIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const INSTAGRAM_USERNAME = "sujalmakesstuff";
const INSTAGRAM_HANDLE = "@sujalmakesstuff";
const INSTAGRAM_URL = "https://instagram.com/sujalmakesstuff";
const PHOTOGRAPHY_INSTAGRAM_USERNAME = "photographywithsujal";
const PHOTOGRAPHY_INSTAGRAM_HANDLE = "@photographywithsujal";
const PHOTOGRAPHY_INSTAGRAM_URL = "https://instagram.com/photographywithsujal";

// Instagram's app only registers the `instagram://` scheme on mobile OSes, so
// desktop just falls through to the normal href/target=_blank navigation
// below. On mobile, we try the app deep link first; if the app isn't
// installed, the OS silently no-ops the navigation and the tab stays
// visible, so a still-visible page after the timeout means "fall back to
// the web profile". If the app *did* open, the tab gets backgrounded
// (document.hidden flips true) before the timeout fires, and the
// visibilitychange listener cancels the fallback.
function openInstagramApp(e: React.MouseEvent<HTMLAnchorElement>, username: string) {
  const isMobile =
    typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (!isMobile) return;

  e.preventDefault();

  const webUrl = `https://instagram.com/${username}`;
  const appUrl = `instagram://user?username=${username}`;

  const fallbackTimer = setTimeout(() => {
    if (!document.hidden) {
      window.location.href = webUrl;
    }
  }, 1500);

  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) clearTimeout(fallbackTimer);
    },
    { once: true }
  );

  window.location.href = appUrl;
}
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

const LOOKING_FOR_OPTIONS = [
  "Real Estate Media",
  "Drone / FPV",
  "Portrait Shoot",
  "Pet Shoot",
  "Event Photography",
  "3D Printing",
  "Bulk 3D Print Order",
  "Other",
];

const inputClasses =
  "w-full rounded-lg border border-warm-300 bg-warm-50 px-4 py-2.5 text-sm text-warm-900 placeholder:text-warm-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const formRef = React.useRef<HTMLFormElement>(null);
  const [selected, setSelected] = React.useState<string[]>([]);
  const [status, setStatus] = React.useState<Status>("idle");
  const [errorMessage, setErrorMessage] = React.useState("");
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, boolean>>({});

  function toggleOption(option: string) {
    setSelected((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    );
  }

  const showPrintingFields =
    selected.includes("3D Printing") || selected.includes("Bulk 3D Print Order");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const name = form.get("name")?.toString().trim() ?? "";
    const email = form.get("email")?.toString().trim() ?? "";
    const message = form.get("message")?.toString().trim() ?? "";
    const purchaseType = form.get("purchase_type")?.toString().trim() ?? "";
    const timeline = form.get("timeline")?.toString().trim() ?? "";
    const honeypot = form.get("botcheck");

    // Belt-and-suspenders on top of the `required` attributes: those already
    // block a native submit on empty fields, but this catches whitespace-
    // only input and gives us field-level error styling to point at.
    const errors: Record<string, boolean> = {
      name: !name,
      email: !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
      message: !message,
    };
    setFieldErrors(errors);
    if (Object.values(errors).some(Boolean)) {
      setStatus("error");
      setErrorMessage("Please fill in your name, a valid email, and a message.");
      return;
    }

    // Honeypot: a hidden checkbox real users never see or check. Bots that
    // blindly fill every field trip it; Web3Forms silently drops submissions
    // where this is set, so no visible error state is needed for this case.
    if (honeypot) {
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New inquiry from ${name}`,
          name,
          email,
          message,
          looking_for: selected.length ? selected.join(", ") : "Not specified",
          ...(purchaseType && { purchase_type: purchaseType }),
          ...(timeline && { timeline }),
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        formRef.current?.reset();
        setSelected([]);
        setFieldErrors({});
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Something went wrong sending that — please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Couldn't reach the server — check your connection and try again.");
    }
  }

  const isSubmitting = status === "submitting";

  return (
    <section id="contact" className="relative overflow-hidden bg-warm-50 py-14 sm:py-20 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_100%,rgba(217,154,61,0.14),transparent)]" />

      <div className="relative mx-auto max-w-2xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Contact
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-warm-900 sm:text-3xl md:text-4xl">
            Let&apos;s make something
          </h2>
          <p className="mt-3 text-sm text-warm-600 sm:mt-4 sm:text-base">
            Tell me about your listing, session, or print job and I&apos;ll
            get back to you with pricing and availability — usually within a
            day.
          </p>
        </motion.div>

        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 rounded-2xl border border-warm-200 bg-warm-100/70 p-5 backdrop-blur-sm sm:mt-8 sm:p-6 md:mt-10 md:p-8"
        >
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-warm-700">
                Your name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className={inputClasses}
                aria-invalid={fieldErrors.name || undefined}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-warm-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={inputClasses}
                aria-invalid={fieldErrors.email || undefined}
              />
            </div>
          </div>

          <fieldset className="mt-4 sm:mt-5 md:mt-6">
            <legend className="text-sm font-medium text-warm-700">I&apos;m looking for...</legend>
            <div className="mt-2 flex flex-wrap gap-2 sm:mt-3">
              {LOOKING_FOR_OPTIONS.map((option) => {
                const isSelected = selected.includes(option);
                return (
                  <motion.button
                    key={option}
                    type="button"
                    onClick={() => toggleOption(option)}
                    aria-pressed={isSelected}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      isSelected
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-warm-300 bg-warm-50 text-warm-500 hover:border-warm-400 hover:text-warm-800"
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    {option}
                  </motion.button>
                );
              })}
            </div>
          </fieldset>

          <AnimatePresence>
            {showPrintingFields && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] as const }}
                className="overflow-hidden"
              >
                <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 md:mt-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="purchase_type" className="text-sm font-medium text-warm-700">
                      Personal / Business / Bulk or resale
                    </label>
                    <select
                      id="purchase_type"
                      name="purchase_type"
                      defaultValue=""
                      className={inputClasses}
                    >
                      <option value="" disabled>
                        Select one
                      </option>
                      <option value="Personal">Personal</option>
                      <option value="Business">Business</option>
                      <option value="Bulk / Resale">Bulk / Resale</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="timeline" className="text-sm font-medium text-warm-700">
                      Timeline / deadline
                    </label>
                    <input
                      id="timeline"
                      name="timeline"
                      type="text"
                      placeholder="e.g. Needed by August 10"
                      className={inputClasses}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-4 flex flex-col gap-2 sm:mt-5 md:mt-6">
            <label htmlFor="message" className="text-sm font-medium text-warm-700">
              Tell me a bit about the project
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className={`${inputClasses} resize-none`}
              aria-invalid={fieldErrors.message || undefined}
            />
          </div>

          <Button type="submit" theme="light" disabled={isSubmitting} className="mt-4 w-full sm:mt-5 md:mt-6">
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              "Send Inquiry"
            )}
          </Button>

          <AnimatePresence mode="wait">
            {status === "success" && (
              <motion.p
                key="success"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-3 flex items-center justify-center gap-1.5 text-center text-sm font-medium text-primary"
              >
                <CheckCircle2 className="h-4 w-4" />
                Message sent — I&apos;ll get back to you within a day.
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                key="error"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-3 flex items-center justify-center gap-1.5 text-center text-sm font-medium text-error"
              >
                <AlertCircle className="h-4 w-4" />
                {errorMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row md:mt-8">
          <ButtonLink
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => openInstagramApp(e, INSTAGRAM_USERNAME)}
            variant="outline"
            theme="light"
            size="sm"
          >
            <InstagramIcon className="h-4 w-4" />
            {INSTAGRAM_HANDLE}
          </ButtonLink>
          <ButtonLink
            href={PHOTOGRAPHY_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => openInstagramApp(e, PHOTOGRAPHY_INSTAGRAM_USERNAME)}
            variant="outline"
            theme="light"
            size="sm"
          >
            <InstagramIcon className="h-4 w-4" />
            {PHOTOGRAPHY_INSTAGRAM_HANDLE}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
