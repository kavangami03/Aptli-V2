"use client";

import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import {
  type AccessErrors,
  type AccessForm,
  accessFieldOrder,
  emptyAccessForm,
  validateAccess,
} from "@/lib/request-access";
import { propertyOptions, roomOptions } from "@/content/home";

type Status = "idle" | "sending" | "done" | "failed";

/** One labelled field with its inline error (top level, so inputs never remount while typing). */
function Field({
  id,
  label,
  error,
  optional,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-baseline justify-between gap-2 font-display text-small font-bold text-ink"
      >
        {label}
        {optional && <span className="font-sans text-caption font-normal text-subtle">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-small font-medium text-block">
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="size-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="8" cy="8" r="6" />
            <path d="M8 5v3.5M8 11h.01" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Request Access form: the live site's fields, inputs ≥16px, inline errors that screen readers announce,
 * custom accessible dropdowns, and a hidden honeypot.
 */
export function RequestAccessForm() {
  const uid = useId();
  const [form, setForm] = useState<AccessForm>(emptyAccessForm);
  const [errors, setErrors] = useState<AccessErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const clear = (k: keyof AccessForm) => errors[k] && setErrors((er) => ({ ...er, [k]: undefined }));
  const set = (k: keyof AccessForm) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    clear(k);
  };
  const pick = (k: keyof AccessForm) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    clear(k);
  };

  const focusFirst = (er: AccessErrors) => {
    const first = accessFieldOrder.find((k) => er[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const er = validateAccess(form);
    setErrors(er);
    if (Object.keys(er).length) {
      focusFirst(er);
      return;
    }
    setStatus("sending");
    try {
      const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const res = await fetch("/api/request-access/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: honeypot }),
      });
      const data = (await res.json()) as { ok: boolean; errors?: AccessErrors };
      if (data.ok) setStatus("done");
      else if (data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        focusFirst(data.errors);
      } else setStatus("failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "done") {
    return (
      <div role="status" className="flex flex-col items-start py-stack-md">
        <span aria-hidden className="grid size-14 place-items-center rounded-[16px] bg-ok text-white">
          <svg
            viewBox="0 0 16 16"
            className="size-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3.5 8.5l3 3 6-7" />
          </svg>
        </span>
        <h3 className="mt-5 text-h4">Thanks, {form.firstName.trim()}. Your request is in.</h3>
        <p className="mt-3 text-muted">We will reply to {form.email.trim()} to set up a meeting about your property.</p>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;
  const fieldProps = (k: keyof AccessForm, label: string) => ({ id: `${uid}-${k}`, label, error: errors[k] });
  const inputProps = (k: keyof AccessForm) => ({
    id: `${uid}-${k}`,
    name: k,
    value: form[k],
    onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
    className: cn(
      "h-12 w-full rounded-[12px] bg-paper px-4 text-[1rem] text-ink ring-1 ring-line transition-[box-shadow,background-color] outline-none placeholder:text-subtle focus:bg-surface focus:ring-2 focus:ring-brand-600",
      errors[k] && "ring-2 ring-block",
    ),
  });
  const selectProps = (k: "properties" | "rooms", options: string[], placeholder: string) => ({
    id: `${uid}-${k}`,
    name: k,
    value: form[k],
    onChange: pick(k),
    options,
    placeholder,
    invalid: !!errors[k],
    describedBy: errors[k] ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4">
      <p aria-live="polite" className={cn("text-small font-medium text-block", !errorCount && "sr-only")}>
        {errorCount ? `Please fix ${errorCount} ${errorCount === 1 ? "field" : "fields"} below.` : ""}
      </p>

      <div className="grid grid-cols-2 gap-4 max-bp576:grid-cols-1">
        <Field {...fieldProps("firstName", "First name")}>
          <input type="text" autoComplete="given-name" {...inputProps("firstName")} />
        </Field>
        <Field {...fieldProps("lastName", "Last name")}>
          <input type="text" autoComplete="family-name" {...inputProps("lastName")} />
        </Field>
        <Field {...fieldProps("email", "Email")}>
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="name@yourhotel.com"
            {...inputProps("email")}
          />
        </Field>
        <Field {...fieldProps("phone", "Phone")}>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="(555) 123-4567" {...inputProps("phone")} />
        </Field>
      </div>
      <Field {...fieldProps("company", "Hotel / company")}>
        <input type="text" autoComplete="organization" {...inputProps("company")} />
      </Field>
      <div className="grid grid-cols-2 gap-4 max-bp576:grid-cols-1">
        <Field {...fieldProps("properties", "Number of properties")}>
          <Select {...selectProps("properties", propertyOptions, "Select")} />
        </Field>
        <Field {...fieldProps("rooms", "Average no. of rooms")}>
          <Select {...selectProps("rooms", roomOptions, "Select")} />
        </Field>
      </div>
      <Field {...fieldProps("pms", "PMS")} optional>
        <input type="text" placeholder="e.g. Opera, Mews, Cloudbeds" {...inputProps("pms")} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech, bots fill it */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" variant="brand" size="lg" className="mt-2 w-full" disabled={status === "sending"}>
        {status === "sending" ? "Sending your request" : "Submit"}
      </Button>

      {status === "failed" && (
        <p role="alert" className="text-small font-medium text-block">
          Something went wrong sending your request. Please try again, or email us at {site.contact.email}.
        </p>
      )}
      <p className="text-caption text-subtle">
        Questions? Email us at{" "}
        <a
          href={`mailto:${site.contact.email}`}
          className="font-semibold text-ink underline decoration-brand-500 underline-offset-4"
        >
          {site.contact.email}
        </a>
      </p>
    </form>
  );
}
