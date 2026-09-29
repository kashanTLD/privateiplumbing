"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DossierCorners } from "@/components/graphics/DossierCorners";
import { GoldRule } from "@/components/graphics/GoldRule";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact } from "@/content/contact";
import { services } from "@/content/services";
import { site } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type FormState = {
  name: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const empty: FormState = {
  name: "",
  phone: "",
  email: "",
  city: "",
  service: "",
  message: "",
};

const labelClass =
  "font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase";
const inputClass =
  "mt-2 w-full border border-hairline bg-ink px-4 py-3 text-sm text-paper outline-none transition-colors placeholder:text-muted/55 focus:border-gold";
const buttonClass =
  "inline-flex items-center justify-center bg-gold px-5 py-3 text-sm font-medium tracking-wide text-ink transition-colors hover:bg-gold-highlight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60";

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = contact.errors.name;
  if (!/^[\d\s()+.-]{7,}$/.test(values.phone.trim())) errors.phone = contact.errors.phone;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = contact.errors.email;
  }
  if (values.message.trim().length < 8) errors.message = contact.errors.message;
  return errors;
}

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [values, setValues] = useState<FormState>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-contact-panel]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-contact-field]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-contact-stamp]", { autoAlpha: 1, scale: 1, rotate: 0 });
            return;
          }

          gsap.fromTo(
            "[data-contact-panel]",
            { autoAlpha: 0, y: 48 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: { trigger: "[data-contact-panel]", start: "top 82%" },
            },
          );

          gsap.fromTo(
            "[data-contact-field]",
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              stagger: 0.06,
              scrollTrigger: { trigger: "[data-contact-panel]", start: "top 72%" },
            },
          );

          gsap.fromTo(
            "[data-contact-stamp]",
            { autoAlpha: 0, scale: 1.25, rotate: -10 },
            {
              autoAlpha: 1,
              scale: 1,
              rotate: 0,
              duration: 0.6,
              ease: "back.out(2.2)",
              scrollTrigger: { trigger: "[data-contact-panel]", start: "top 58%" },
            },
          );
        },
        root.current ?? undefined,
      );
    },
    { scope: root },
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("submit failed");
      setStatus("success");
      setValues(empty);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      ref={root}
      id="contact"
      className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={contact.title}
          lede={contact.lede}
        />

        <article
          data-contact-panel
          className="relative mt-16 bg-panel px-6 py-10 text-paper will-change-transform sm:mt-20 sm:px-12 sm:py-14"
        >
          <DossierCorners className="inset-3 text-gold" />

          <div className="flex flex-wrap items-start justify-between gap-4">
            <p data-contact-field className={labelClass}>
              {contact.fileHeader}
            </p>
            <span
              data-contact-stamp
              className="inline-block -rotate-6 border border-gold-muted px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.22em] text-gold uppercase"
            >
              {contact.stamp}
            </span>
          </div>

          <GoldRule className="my-8 max-w-xs" />

          {status === "success" ? (
            <div data-contact-field className="max-w-xl py-6">
              <p className="font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
                {contact.successTitle}
              </p>
              <p className="mt-4 leading-relaxed text-muted">{contact.successBody}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  className={buttonClass}
                  onClick={() => setStatus("idle")}
                >
                  File another
                </button>
                <Button href={site.phoneHref} variant="outline">
                  {site.phoneDisplay}
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="relative">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  id="contact-name"
                  label={contact.fields.name}
                  error={errors.name}
                >
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => update("name", event.target.value)}
                    className={inputClass}
                    required
                  />
                </Field>

                <Field
                  id="contact-phone"
                  label={contact.fields.phone}
                  error={errors.phone}
                >
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    className={inputClass}
                    required
                  />
                </Field>

                <Field
                  id="contact-email"
                  label={contact.fields.email}
                  error={errors.email}
                >
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => update("email", event.target.value)}
                    className={inputClass}
                    required
                  />
                </Field>

                <Field id="contact-city" label={contact.fields.city}>
                  <input
                    id="contact-city"
                    name="city"
                    autoComplete="address-level2"
                    value={values.city}
                    onChange={(event) => update("city", event.target.value)}
                    className={inputClass}
                  />
                </Field>

                <Field
                  id="contact-service"
                  label={contact.fields.service}
                  className="sm:col-span-2"
                >
                  <select
                    id="contact-service"
                    name="service"
                    value={values.service}
                    onChange={(event) => update("service", event.target.value)}
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="">{contact.fields.servicePlaceholder}</option>
                    {services.map((service) => (
                      <option key={service.slug} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                    <option value="Other / not listed">Other / not listed</option>
                  </select>
                </Field>

                <Field
                  id="contact-message"
                  label={contact.fields.message}
                  error={errors.message}
                  className="sm:col-span-2"
                >
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(event) => update("message", event.target.value)}
                    placeholder={contact.fields.messagePlaceholder}
                    className={`${inputClass} resize-y min-h-32`}
                    required
                  />
                </Field>
              </div>

              {status === "error" ? (
                <p className="mt-6 text-sm text-gold-highlight" role="alert">
                  {contact.errors.submit}
                </p>
              ) : null}

              <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <button
                  type="submit"
                  className={buttonClass}
                  disabled={status === "submitting"}
                >
                  {status === "submitting"
                    ? contact.submittingLabel
                    : contact.submitLabel}
                </button>
                <div>
                  <p className={`${labelClass} text-muted`}>{contact.phonePrompt}</p>
                  <a
                    href={site.phoneHref}
                    className="mt-2 inline-block font-display text-3xl leading-none font-extrabold tracking-wide text-paper transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>
            </form>
          )}
        </article>
      </Container>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div data-contact-field className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-2 font-mono text-[0.65rem] tracking-[0.12em] text-gold-highlight uppercase">
          {error}
        </p>
      ) : null}
    </div>
  );
}
