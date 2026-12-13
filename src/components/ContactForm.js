"use client";

import { useState } from "react";

const fields = [
  { id: "name", label: "Name", type: "text", placeholder: "Your name" },
  { id: "email", label: "Email", type: "email", placeholder: "you@example.com" },
];

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("sent");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="self-start border-t border-ink pt-6">
        <h3 className="font-serif text-3xl leading-none">Message sent.</h3>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
          Thanks for reaching out — I&apos;ll reply as soon as I can.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn mt-8"
        >
          Write another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="self-start">
      <p className="eyebrow mb-6">Send a message</p>

      <div className="space-y-6">
        {fields.map((field) => (
          <div key={field.id}>
            <label htmlFor={field.id} className="eyebrow block text-ink">
              {field.label} <span className="text-accent">*</span>
            </label>
            <input
              type={field.type}
              id={field.id}
              name={field.id}
              required
              value={formData[field.id]}
              onChange={handleChange}
              placeholder={field.placeholder}
              className="field mt-1"
            />
          </div>
        ))}

        <div>
          <label htmlFor="message" className="eyebrow block text-ink">
            Message <span className="text-accent">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="What are you working on?"
            className="field mt-1 resize-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-invert mt-8 w-full"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      {status === "error" && (
        <p className="mt-4 text-[0.8125rem] leading-relaxed text-accent">
          That didn&apos;t go through. Try again, or email me directly.
        </p>
      )}
    </form>
  );
}
