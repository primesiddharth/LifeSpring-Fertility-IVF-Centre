"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, CalendarHeart } from "lucide-react";

const contactInfo = [
  { icon: MapPin, label: "Address", value: "15, Medical Enclave, Banjara Hills, Hyderabad – 500034" },
  { icon: Phone, label: "Phone", value: "9345678120", href: "tel:9345678120" },
  { icon: Mail, label: "Email", value: "care@lifespringivf.in", href: "mailto:care@lifespringivf.in" },
  { icon: Clock, label: "Hours", value: "Mon – Sat: 8:30 AM – 7:00 PM" },
];

const treatments = [
  "Fertility Consultation",
  "IVF",
  "IUI",
  "ICSI",
  "Egg Freezing",
  "Male Fertility Treatment",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-gradient-to-b from-secondary/30 to-white relative overflow-hidden">
      <div className="absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-primary/8 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-primary/15 px-4 py-1.5 text-xs font-semibold text-primary tracking-wide uppercase shadow-sm">
            Get in Touch
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight text-foreground text-balance">
            Book your appointment
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Reach out to schedule a consultation or ask any questions. Our team will get back
            to you promptly.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-8">
          {/* contact info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-3xl bg-white border border-border p-6 shadow-sm">
              <h3 className="font-display text-xl font-bold text-foreground">LifeSpring Fertility &amp; IVF Centre</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Visit us in the heart of Banjara Hills, Hyderabad — or call us to speak with
                our care coordinators.
              </p>
              <ul className="mt-6 space-y-5">
                {contactInfo.map((c) => (
                  <li key={c.label} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <c.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{c.label}</div>
                      {c.href ? (
                        <a href={c.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">{c.value}</a>
                      ) : (
                        <div className="text-sm font-medium text-foreground">{c.value}</div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* map placeholder */}
            <div className="rounded-3xl bg-white border border-border p-6 shadow-sm">
              <div className="relative h-44 rounded-2xl bg-secondary/50 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-grid opacity-60" />
                <div className="relative flex flex-col items-center text-primary">
                  <MapPin className="h-9 w-9 drop-shadow" />
                  <span className="mt-2 text-sm font-semibold">Banjara Hills, Hyderabad</span>
                  <span className="text-xs text-muted-foreground">Interactive map coming soon</span>
                </div>
              </div>
            </div>
          </div>

          {/* form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white border border-border p-7 sm:p-8 shadow-sm space-y-5"
            >
              <div className="flex items-center gap-2 text-primary mb-1">
                <CalendarHeart className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold text-foreground">Request an Appointment</h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full Name" id="name">
                  <input id="name" name="name" required placeholder="Your name" className={inputCls} />
                </Field>
                <Field label="Phone Number" id="phone">
                  <input id="phone" name="phone" type="tel" required placeholder="e.g. 9876543210" className={inputCls} />
                </Field>
                <Field label="Email" id="email">
                  <input id="email" name="email" type="email" required placeholder="you@example.com" className={inputCls} />
                </Field>
                <Field label="Preferred Treatment" id="treatment">
                  <select id="treatment" name="treatment" className={inputCls} defaultValue="">
                    <option value="" disabled>Select a treatment</option>
                    {treatments.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Preferred Date" id="date">
                <input id="date" name="date" type="date" className={inputCls} />
              </Field>

              <Field label="Message" id="message">
                <textarea id="message" name="message" rows={4} placeholder="Tell us briefly about your concerns or questions…" className={inputCls + " resize-none"} />
              </Field>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5 transition-all"
              >
                <Send className="h-4.5 w-4.5" />
                Submit Request
              </button>

              {submitted && (
                <div className="flex items-center gap-2.5 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700 animate-fade-in">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  Thank you! Your request has been received. Our team will contact you shortly.
                </div>
              )}

              <p className="text-xs text-muted-foreground text-center">
                This is a demo form — no information is stored or sent.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-input bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors";

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
        {label}
      </label>
      {children}
    </div>
  );
}
