"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Dictionary } from "@/content";
import {
  contactLimits,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/validation";

type FormContent = Dictionary["contact"]["form"];
type Status = "editing" | "submitting" | "failed" | "prepared" | "sent";

type ContactFormProps = {
  content: FormContent;
  deliveryEnabled: boolean;
  email: string;
};

const emptyValues: ContactValues = { name: "", reply: "", message: "" };
const fieldOrder = ["name", "reply", "message"] as const;
const inputClass =
  "mt-2 block w-full border border-grey bg-panel px-4 py-3 text-base text-paper transition-colors hover:border-mist aria-invalid:border-alert";
const buttonClass =
  "min-h-12 bg-accent px-6 py-3 font-semibold text-ink transition-colors hover:bg-paper disabled:cursor-wait disabled:opacity-60";
const textButtonClass =
  "min-h-12 font-semibold underline decoration-grey decoration-2 underline-offset-8 hover:decoration-accent";

export function ContactForm({
  content,
  deliveryEnabled,
  email,
}: ContactFormProps) {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("editing");
  const [copyStatus, setCopyStatus] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const showsResult = status === "prepared" || status === "sent";

  useEffect(() => {
    if (showsResult) resultRef.current?.focus();
  }, [showsResult]);

  function update(field: keyof ContactValues, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field]) {
      setErrors({ ...errors, [field]: validateContact(next)[field] });
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus("editing");
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    if (!deliveryEnabled) {
      setStatus("prepared");
      return;
    }

    const website = new FormData(event.currentTarget).get("website");
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website }),
      });
      if (response.status === 501) setStatus("prepared");
      else setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  function edit() {
    setCopyStatus("");
    flushSync(() => setStatus("editing"));
    formRef.current?.querySelector<HTMLElement>('[name="name"]')?.focus();
  }

  function reset() {
    setValues(emptyValues);
    setErrors({});
    edit();
  }

  const preparedText = `${content.name}: ${values.name.trim()}\n${content.reply}: ${values.reply.trim()}\n\n${values.message.trim()}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopyStatus(content.copied);
    } catch {
      setCopyStatus(content.copyFailed);
    }
  }

  if (status === "sent") {
    return (
      <div className="border-t-2 border-accent pt-6">
        <h2 ref={resultRef} tabIndex={-1} className="display text-3xl outline-none">
          {content.sentTitle}
        </h2>
        <p className="mt-3 text-lg text-mist">{content.sentText}</p>
        <button type="button" className={`${textButtonClass} mt-4`} onClick={reset}>
          {content.again}
        </button>
      </div>
    );
  }

  if (status === "prepared") {
    const mailto = `mailto:${email}?subject=${encodeURIComponent(content.emailSubject)}&body=${encodeURIComponent(preparedText)}`;
    return (
      <div className="border-t-2 border-accent pt-6">
        <h2 ref={resultRef} tabIndex={-1} className="display text-3xl outline-none">
          {content.preparedTitle}
        </h2>
        <p className="mt-3 text-lg text-mist">
          {email ? content.preparedEmailText : content.preparedText}
        </p>
        <label className="mt-6 block font-medium">
          {content.preparedLabel}
          <textarea readOnly rows={8} value={preparedText} className={inputClass} />
        </label>
        <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
          {email && (
            <a href={mailto} className={`${buttonClass} inline-flex items-center`}>
              {content.openEmail}
            </a>
          )}
          <button
            type="button"
            className={email ? textButtonClass : buttonClass}
            onClick={copy}
          >
            {content.copy}
          </button>
          <button
            type="button"
            className={textButtonClass}
            onClick={edit}
          >
            {content.edit}
          </button>
        </div>
        <p role="status" className="mt-3 min-h-6 text-accent">
          {copyStatus}
        </p>
      </div>
    );
  }

  const hasErrors = Object.values(errors).some(Boolean);

  function fieldProps(field: keyof ContactValues, hint?: string) {
    const describedBy = [
      hint ? `contact-${field}-hint` : "",
      errors[field] ? `contact-${field}-error` : "",
    ]
      .filter(Boolean)
      .join(" ");
    return {
      id: `contact-${field}`,
      name: field,
      value: values[field],
      required: true,
      maxLength: contactLimits[field],
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": describedBy || undefined,
      className: inputClass,
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => update(field, event.target.value),
    };
  }

  function fieldNotes(field: keyof ContactValues, hint?: string) {
    const error = errors[field];
    return (
      <>
        {hint && (
          <p id={`contact-${field}-hint`} className="mt-2 text-sm text-mist">
            {hint}
          </p>
        )}
        {error && (
          <p id={`contact-${field}-error`} className="mt-2 text-alert">
            {content.errors[error]}
          </p>
        )}
      </>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={submit} className="space-y-7">
      {!deliveryEnabled && (
        <p className="border-l-2 border-accent pl-4 text-mist">
          {content.disabledNotice}
        </p>
      )}
      <div>
        <label htmlFor="contact-name" className="font-medium">
          {content.name}
        </label>
        <input type="text" autoComplete="name" {...fieldProps("name")} />
        {fieldNotes("name")}
      </div>
      <div>
        <label htmlFor="contact-reply" className="font-medium">
          {content.reply}
        </label>
        <input
          type="text"
          autoCapitalize="none"
          {...fieldProps("reply", content.replyHint)}
        />
        {fieldNotes("reply", content.replyHint)}
      </div>
      <div>
        <label htmlFor="contact-message" className="font-medium">
          {content.message}
        </label>
        <textarea rows={6} {...fieldProps("message", content.messageHint)} />
        {fieldNotes("message", content.messageHint)}
      </div>
      <div className="hidden" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div role="alert" className="text-alert">
        {hasErrors && content.errorSummary}
        {status === "failed" && !hasErrors && content.failed}
      </div>
      <button
        type="submit"
        className={buttonClass}
        disabled={status === "submitting"}
      >
        {status === "submitting"
          ? content.submitting
          : deliveryEnabled
            ? content.submit
            : content.prepare}
      </button>
    </form>
  );
}
