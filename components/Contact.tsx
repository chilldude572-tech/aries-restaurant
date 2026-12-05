"use client";

import { useState } from "react";
import { site } from "@/data/content";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 md:py-36">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <div>
          <p className="text-terracotta text-sm tracking-[0.2em] uppercase mb-4">Reservations</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Join us for dinner.</h2>
          <p className="text-charcoal/80 text-lg mb-10">
            For parties of 6 or more, or private dining inquiries, please call or email directly.
          </p>

          <div className="space-y-4 text-lg">
            <p>{site.address}</p>
            <p>{site.hours}</p>
            <p>
              <a href={`tel:${site.phone}`} className="hover:text-terracotta">{site.phone}</a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-terracotta">{site.email}</a>
            </p>
          </div>
        </div>

        <div>
          {submitted ? (
            <div className="bg-forest/10 border border-forest/20 rounded-2xl p-10 text-center">
              <p className="font-serif text-2xl mb-2">Request received.</p>
              <p className="text-charcoal/70">We’ll confirm your table shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                required
                type="text"
                placeholder="Name"
                className="w-full bg-transparent border-b border-charcoal/20 py-3 focus:outline-none focus:border-terracotta"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="w-full bg-transparent border-b border-charcoal/20 py-3 focus:outline-none focus:border-terracotta"
              />
              <input
                required
                type="text"
                placeholder="Date & Time"
                className="w-full bg-transparent border-b border-charcoal/20 py-3 focus:outline-none focus:border-terracotta"
              />
              <input
                required
                type="number"
                placeholder="Party size"
                className="w-full bg-transparent border-b border-charcoal/20 py-3 focus:outline-none focus:border-terracotta"
              />
              <textarea
                placeholder="Notes (optional)"
                rows={3}
                className="w-full bg-transparent border-b border-charcoal/20 py-3 focus:outline-none focus:border-terracotta resize-none"
              />
              <button
                type="submit"
                className="mt-4 bg-terracotta text-cream px-8 py-4 rounded-full text-sm tracking-wide hover:bg-terracotta/90 transition-colors"
              >
                Request Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
