"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { contact, services } from "@/lib/site";

// There is no form backend yet: submitting opens the visitor's email app with the
// message composed. Swap handleSubmit for an API call when one exists.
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
    "form-input w-full rounded-lg border-gray-200 bg-gray-50/60 py-2.5 text-[15px] text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:bg-white focus:ring-blue-500";

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
      {topic && (
        <p className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-800 sm:col-span-2">
          Regarding: <strong>{topic}</strong>
        </p>
      )}
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">Full name</label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">Business email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="company" className="mb-1 block text-sm font-medium text-gray-700">Business name</label>
        <input id="company" name="company" required autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-medium text-gray-700">Phone number</label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="linkedin" className="mb-1 block text-sm font-medium text-gray-700">
          LinkedIn profile <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <input id="linkedin" name="linkedin" type="url" placeholder="https://linkedin.com/in/…" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="service" className="mb-1 block text-sm font-medium text-gray-700">Service</label>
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
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-700">How can we help?</label>
        <textarea id="message" name="message" rows={4} className={`form-textarea ${field}`} />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="btn bg-linear-to-t from-blue-600 to-blue-500 text-white shadow-sm hover:from-blue-700"
        >
          Send message <span className="ml-1 text-blue-200">-&gt;</span>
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
