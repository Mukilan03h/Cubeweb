"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { contact, services } from "@/lib/site";

// There is no form backend yet: submitting opens the visitor's email app with the
// message composed. Swap handleSubmit for an API call when one exists.
/** New-UI styling of the contact form (same mailto behaviour as components/contact-form.tsx). */
export default function ContactForm() {
  const params = useSearchParams();
  const preService = params.get("service") ?? "";
  const topic = params.get("topic") ?? "";
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const subject = topic || (get("service") ? `Enquiry: ${get("service")}` : "Enquiry from website");
    const details = [
      `Name: ${get("name")}`,
      `Business email: ${get("email")}`,
      `Business name: ${get("company")}`,
      `Phone: ${get("phone")}`,
      get("linkedin") ? `LinkedIn: ${get("linkedin")}` : "",
      get("service") ? `Service: ${get("service")}` : "",
    ].filter(Boolean);
    const body = [...details, "", get("message")].join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "form-input w-full rounded-2xl border-gray-200 bg-white px-4 py-3 text-[15px] text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:ring-gray-900";

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
      {topic && (
        <p className="rounded-2xl bg-white px-4 py-3 text-sm text-gray-700 ring-1 ring-gray-200 sm:col-span-2">
          Regarding: <strong className="font-medium text-gray-900">{topic}</strong>
        </p>
      )}
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-gray-700">Full name</label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-gray-700">Business email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="company" className="mb-1.5 block text-sm text-gray-700">Business name</label>
        <input id="company" name="company" required autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm text-gray-700">Phone number</label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="linkedin" className="mb-1.5 block text-sm text-gray-700">
          LinkedIn profile <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <input id="linkedin" name="linkedin" type="url" placeholder="https://linkedin.com/in/…" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="service" className="mb-1.5 block text-sm text-gray-700">Service</label>
        <select id="service" name="service" defaultValue={preService} className={`form-select ${field}`}>
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.id} value={s.code}>
              {s.code} — {s.name}
            </option>
          ))}
          <option value="ARIVU LLM">ARIVU LLM — Tamil foundation model</option>
          <option value="Products">Enterprise products</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block text-sm text-gray-700">How can we help?</label>
        <textarea id="message" name="message" rows={4} className={`form-textarea ${field}`} />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-[15px] text-white transition hover:bg-gray-800"
        >
          Send message <span aria-hidden="true">→</span>
        </button>
        <p className="text-xs text-gray-500" aria-live="polite">
          {sent
            ? "Your email app should now be open with the message ready to send."
            : "Opens your email app with this message ready to send."}
        </p>
      </div>
    </form>
  );
}
