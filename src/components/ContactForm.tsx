"use client";

import { useState, type FormEvent } from "react";
import { useT } from "@/lib/i18n";

const fields = [
  { name: "name", label: { en: "Name", es: "Nombre" }, type: "text", autoComplete: "name", required: true },
  { name: "email", label: { en: "Email", es: "Correo electrónico" }, type: "email", autoComplete: "email", required: true },
  { name: "company", label: { en: "Company (optional)", es: "Empresa (opcional)" }, type: "text", autoComplete: "organization", required: false },
  { name: "phone", label: { en: "Phone (optional)", es: "Teléfono (opcional)" }, type: "tel", autoComplete: "tel", required: false },
];

const fieldClass =
  "mt-1.5 w-full rounded-[10px] border border-primary/30 bg-white px-4 text-base text-ink transition outline-none hover:border-primary/60 focus:border-primary focus:ring-4 focus:ring-primary/15 md:text-[17px]";

const labelClass = "block text-[15px] font-semibold tracking-[0.03em] text-body";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const t = useT();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect an email service or API route. Nothing is sent yet.
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-[20px] border border-primary/15 bg-lavender/50 p-5 shadow-[0_20px_50px_-28px] shadow-primary/40 sm:grid-cols-2 md:p-8"
    >
      {fields.map(({ label, ...field }) => (
        <label key={field.name} className={labelClass}>
          {t(label.en, label.es)}
          <input {...field} className={`${fieldClass} h-12 font-normal`} />
        </label>
      ))}
      <label className={`${labelClass} sm:col-span-2`}>
        {t(
          "What are you working on, and how can I help?",
          "¿En qué estás trabajando y cómo puedo ayudarte?",
        )}
        <textarea
          name="message"
          required
          className={`${fieldClass} block h-[150px] resize-y py-3 font-normal leading-[1.5]`}
        />
      </label>
      <button
        type="submit"
        className="h-[52px] cursor-pointer rounded-[10px] bg-primary px-8 text-[16px] font-semibold tracking-[0.05em] text-white transition hover:brightness-90 sm:col-span-2 sm:justify-self-end md:text-[17px]"
      >
        {t("Send message", "Enviar mensaje")}
      </button>
      <p
        role="status"
        className="rounded-[10px] bg-cream px-4 py-3 text-center text-[14px] text-body empty:hidden sm:col-span-2"
      >
        {submitted &&
          t(
            "This form isn’t connected yet, so your message wasn’t sent.",
            "Este formulario aún no está conectado, así que tu mensaje no se envió.",
          )}
      </p>
    </form>
  );
}
