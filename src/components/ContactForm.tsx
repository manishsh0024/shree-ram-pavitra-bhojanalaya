"use client";

import { useState } from "react";
import { Send, CheckCircle2, MessageCircle } from "lucide-react";
import { restaurantInfo } from "@/data/restaurant";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "2 Guests",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) {
      setError("Please enter your name and message.");
      return;
    }
    setError("");
    setSubmitted(true);

    const text = `Namaste Shree Ram Pavitra Bhojanalaya!%0AName: ${encodeURIComponent(
      formData.name
    )}%0APhone: ${encodeURIComponent(
      formData.phone || "Not shared"
    )}%0AGroup: ${encodeURIComponent(
      formData.guests
    )}%0AMessage: ${encodeURIComponent(formData.message)}`;

    window.open(
      `https://wa.me/${restaurantInfo.contact.phoneRaw}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </div>
      )}

      {submitted && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="font-semibold">Inquiry prepared for WhatsApp!</p>
            <p className="text-emerald-800/90 mt-0.5">
              If WhatsApp did not open automatically, call us directly at{" "}
              <a href={`tel:${restaurantInfo.contact.phone}`} className="underline font-semibold">
                {restaurantInfo.contact.phone}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="guest-name"
            className="mb-1.5 block text-sm font-semibold text-foreground"
          >
            Full Name *
          </label>
          <input
            id="guest-name"
            type="text"
            required
            placeholder="Your name"
            value={formData.name}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, name: e.target.value }))
            }
            className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-2 focus:outline-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="guest-phone"
            className="mb-1.5 block text-sm font-semibold text-foreground"
          >
            Phone Number
          </label>
          <input
            id="guest-phone"
            type="tel"
            placeholder="+91 98XXXXXXXX"
            value={formData.phone}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, phone: e.target.value }))
            }
            className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-2 focus:outline-primary/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="guest-count"
          className="mb-1.5 block text-sm font-semibold text-foreground"
        >
          Inquiry Type / Party Size
        </label>
        <select
          id="guest-count"
          value={formData.guests}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, guests: e.target.value }))
          }
          className="h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm text-foreground focus:border-primary focus:outline-2 focus:outline-primary/20"
        >
          <option value="2 Guests">Table for 2 Guests</option>
          <option value="4-6 Guests (Family Hall)">Family Hall (4–6 Guests)</option>
          <option value="Large Group / Family Gathering">Large Group / Family Gathering</option>
          <option value="Bulk / Pre-Order (20+ Guests)">Bulk / Pre-Order (20+ Guests: Dal Baati Churma, Puri Sabji)</option>
          <option value="Takeaway / Parcel">Takeaway / Parcel Inquiry</option>
          <option value="General Feedback">General Feedback / Question</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="guest-message"
          className="mb-1.5 block text-sm font-semibold text-foreground"
        >
          Message *
        </label>
        <textarea
          id="guest-message"
          rows={4}
          required
          placeholder="Let us know your preferred time, dish inquiry, or family dining request..."
          value={formData.message}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, message: e.target.value }))
          }
          className="w-full rounded-2xl border border-border bg-background p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-2 focus:outline-primary/20"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primary-deep hover:shadow-md"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>Send Inquiry via WhatsApp</span>
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
