"use client";

import { useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight, Heart, Baby, Award } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  { icon: Baby, value: "5000+", label: "Babies Delivered" },
  { icon: Heart, value: "65%", label: "Success Rate" },
  { icon: Award, value: "15+", label: "Years of Care" },
  { icon: Star, value: "98%", label: "Patient Satisfaction" },
];

const testimonials = [
  {
    name: "Priya & Karthik S.",
    location: "Hyderabad",
    text: "After three failed cycles elsewhere, LifeSpring gave us hope. The team was honest, gentle and deeply involved. Today we hold our daughter in our arms. We will never forget them.",
    treatment: "IVF",
  },
  {
    name: "Anita Deshmukh",
    location: "Visakhapatnam",
    text: "The doctors explained every single step. I never felt rushed or like just another patient. The compassion here is real — and our twin boys are proof of their expertise.",
    treatment: "ICSI",
  },
  {
    name: "Reshma & Imran K.",
    location: "Hyderabad",
    text: "From the reception to the embryology lab, everything felt calm and professional. The counsellors helped us through the emotional lows. Our son was born this January.",
    treatment: "IUI",
  },
];

export default function SuccessCare() {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  const go = (dir: number) => {
    setActive((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/8 via-secondary/30 to-accent/20 relative overflow-hidden">
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-3xl bg-white/80 backdrop-blur border border-white shadow-lg shadow-primary/5 p-6 text-center hover:-translate-y-1 transition-transform"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-3">
                <s.icon className="h-6 w-6" />
              </div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-none">{s.value}</div>
              <div className="mt-2 text-xs sm:text-sm text-muted-foreground font-medium">{s.label}</div>
            </div>
          ))}
        </div>

        {/* testimonials */}
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-primary/15 px-4 py-1.5 text-xs font-semibold text-primary tracking-wide uppercase shadow-sm">
            Stories of Hope
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight text-foreground text-balance">
            Families who began their story with us
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Sample testimonials shared with consent — representative of our patients' experiences.
          </p>
        </div>

        <div className="mt-10 max-w-3xl mx-auto">
          <div className="relative rounded-[2rem] bg-white shadow-xl shadow-primary/10 ring-1 ring-primary/10 p-8 sm:p-12">
            <Quote className="absolute top-6 left-6 h-10 w-10 text-primary/15" />
            <div className="flex gap-1 justify-center mb-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-center text-lg sm:text-xl font-display text-foreground leading-relaxed text-balance">
              &ldquo;{t.text}&rdquo;
            </p>
            <div className="mt-7 flex flex-col items-center gap-1">
              <div className="font-semibold text-foreground">{t.name}</div>
              <div className="text-sm text-muted-foreground">{t.location}</div>
              <span className="mt-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                {t.treatment} Patient
              </span>
            </div>

            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={() => go(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      i === active ? "w-6 bg-primary" : "w-2 bg-primary/25 hover:bg-primary/50"
                    )}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => go(1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
