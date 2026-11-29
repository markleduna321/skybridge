"use client";

import { CheckCircle2, Send } from "lucide-react";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { siteConfig } from "@/features/site-content/site-config";
import { solutions } from "@/features/site-content/solutions";

type Field = "fullName" | "businessEmail" | "companyName" | "solutionPillar" | "message" | "consent";
type Errors = Partial<Record<Field, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const text = (key: Field) => String(data.get(key) ?? "").trim();
  if (!text("fullName")) errors.fullName = "Please enter your full name.";
  if (!text("businessEmail")) errors.businessEmail = "Please enter your business email.";
  else if (!EMAIL_PATTERN.test(text("businessEmail")))
    errors.businessEmail = "Please enter a valid email address.";
  if (!text("companyName")) errors.companyName = "Please enter your company name.";
  if (!text("solutionPillar")) errors.solutionPillar = "Please choose a solution.";
  if (text("message").length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  if (!data.get("consent")) errors.consent = "Please agree so we can respond to your inquiry.";
  return errors;
}

const inputClass =
  "mt-2 block w-full rounded-xl border border-(--marketing-border) bg-white px-4 py-3 text-sm text-(--marketing-brand-navy) placeholder:text-slate-500 focus:border-(--marketing-brand-royal) focus:outline-2 focus:outline-offset-0 focus:outline-(--marketing-brand-royal)/30 aria-invalid:border-red-500";

export function ContactForm() {
  const formId = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const fieldProps = (name: Field) => ({
    id: `${formId}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${formId}-${name}-error` : undefined,
  });

  const errorText = (name: Field) =>
    errors[name] ? (
      <p id={`${formId}-${name}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[name]}
      </p>
    ) : null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    // Honeypot: real visitors never fill this hidden field.
    if (String(data.get("website") ?? "")) return;
    const nextErrors = validate(data);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const pillar = solutions.find((s) => s.id === get("solutionPillar"))?.title ?? get("solutionPillar");
    const subject = `Website inquiry – ${pillar} – ${get("companyName")}`;
    const body = [
      `Name: ${get("fullName")}`,
      `Email: ${get("businessEmail")}`,
      `Company: ${get("companyName")}`,
      `Phone: ${get("phone") || "—"}`,
      `Solution: ${pillar}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${siteConfig.inquiryForm.recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
    form.reset();
  }

  if (submitted) {
    return (
      <div role="status" className="rounded-3xl border border-(--marketing-border) bg-white p-8 text-center sm:p-12">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-12 text-emerald-500" />
        <h3 className="mt-5 text-xl font-semibold text-(--marketing-brand-navy)">Your email is ready to send</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6">
          We opened your email app with your inquiry pre-filled. Press send and our
                    team will get back to you. If nothing opened, email us at{" "}
          <a className="font-semibold text-(--marketing-brand-royal) underline" href={`mailto:${siteConfig.inquiryForm.recipient}`}>
            {siteConfig.inquiryForm.recipient}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex min-h-11 items-center rounded-full border border-(--marketing-border) px-5 text-sm font-semibold text-(--marketing-brand-navy) hover:border-(--marketing-brand-royal)"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      aria-label="Inquiry form"
      noValidate
      onSubmit={handleSubmit}
      className="rounded-3xl border border-(--marketing-border) bg-white p-7 shadow-[0_24px_48px_-36px_rgba(15,41,92,0.45)] sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-fullName`} className="text-sm font-semibold text-(--marketing-brand-navy)">
            Full name <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input {...fieldProps("fullName")} autoComplete="name" required className={inputClass} />
          {errorText("fullName")}
        </div>
        <div>
          <label htmlFor={`${formId}-businessEmail`} className="text-sm font-semibold text-(--marketing-brand-navy)">
            Business email <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input {...fieldProps("businessEmail")} type="email" autoComplete="email" required className={inputClass} />
          {errorText("businessEmail")}
        </div>
        <div>
          <label htmlFor={`${formId}-companyName`} className="text-sm font-semibold text-(--marketing-brand-navy)">
            Company name <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input {...fieldProps("companyName")} autoComplete="organization" required className={inputClass} />
          {errorText("companyName")}
        </div>
        <div>
          <label htmlFor={`${formId}-phone`} className="text-sm font-semibold text-(--marketing-brand-navy)">
            Phone <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input id={`${formId}-phone`} name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-solutionPillar`} className="text-sm font-semibold text-(--marketing-brand-navy)">
            Solution of interest <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <select {...fieldProps("solutionPillar")} required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Choose a solution
            </option>
            {solutions.map((solution) => (
              <option key={solution.id} value={solution.id}>
                {solution.title}
              </option>
            ))}
            <option value="not-sure">Not sure yet</option>
          </select>
          {errorText("solutionPillar")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-message`} className="text-sm font-semibold text-(--marketing-brand-navy)">
            How can we help? <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <textarea {...fieldProps("message")} rows={5} required className={inputClass} />
          {errorText("message")}
        </div>
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm leading-6">
            <input
              {...fieldProps("consent")}
              type="checkbox"
              value="yes"
              className="mt-1 size-4 shrink-0 rounded border-(--marketing-border) accent-(--marketing-brand-royal)"
            />
            <span>
              I agree that SkyBridge may contact me about this inquiry and have read the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-(--marketing-brand-royal) underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errorText("consent")}
        </div>
      </div>
      <button
        type="submit"
        className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-(--marketing-brand-royal) px-6 text-sm font-semibold text-white transition-colors hover:bg-(--marketing-brand-royal-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal) sm:w-auto"
      >
        <Send aria-hidden="true" className="size-4" />
        Send inquiry
      </button>
    </form>
  );
}
