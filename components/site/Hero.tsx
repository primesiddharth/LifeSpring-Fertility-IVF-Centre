"use client";

import { CalendarHeart, Stethoscope, Phone, ShieldCheck, Sparkles, Award } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-secondary/50 via-white to-white" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-60" />
      <div className="absolute top-20 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl -z-10" />
      <div className="absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-accent/40 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary/80 border border-primary/15 px-4 py-1.5 text-xs font-semibold text-primary tracking-wide uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Advanced Fertility Care in Hyderabad
          </span>

          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-balance text-foreground">
            Your Journey to{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-primary to-teal-600 bg-clip-text text-transparent">
                Parenthood
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C50 3 150 3 298 9"
                  stroke="hsl(30 70% 55%)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            Starts Here.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
            At LifeSpring Fertility &amp; IVF Centre, we combine compassionate care with
            advanced reproductive technology and personalized treatment plans — supporting
            you at every step toward building your family.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5 transition-all"
            >
              <CalendarHeart className="h-4.5 w-4.5" />
              Book an Appointment
            </a>
            <a
              href="#treatments"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-primary/20 px-6 py-3.5 text-sm font-semibold text-primary hover:bg-secondary/60 hover:border-primary/40 transition-all"
            >
              <Stethoscope className="h-4.5 w-4.5" />
              Explore Treatments
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4.5 w-4.5 text-primary" />
              Confidential &amp; ethical care
            </span>
            <span className="inline-flex items-center gap-2">
              <Award className="h-4.5 w-4.5 text-primary" />
              15+ years of expertise
            </span>
            <a href="tel:9345678120" className="inline-flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors">
              <Phone className="h-4.5 w-4.5 text-primary" />
              9345678120
            </a>
          </div>
        </div>

        {/* image collage */}
        <div className="relative animate-fade-in lg:pl-6">
          <div className="relative grid grid-cols-5 grid-rows-6 gap-3 h-[440px] sm:h-[520px]">
            <div className="col-span-3 row-span-4 rounded-3xl overflow-hidden shadow-2xl shadow-primary/15 ring-1 ring-primary/10">
              <img
                src="https://images.pexels.com/photos/6849544/pexels-photo-6849544.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Mother lovingly holding her newborn baby"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-2 row-span-3 rounded-3xl overflow-hidden shadow-xl shadow-primary/10 ring-1 ring-primary/10">
              <img
                src="https://images.pexels.com/photos/7088531/pexels-photo-7088531.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Doctor consulting with a patient"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-2 row-span-3 rounded-3xl overflow-hidden shadow-xl shadow-primary/10 ring-1 ring-primary/10">
              <img
                src="https://images.pexels.com/photos/7108324/pexels-photo-7108324.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Modern clinic interior"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-3 row-span-2 rounded-3xl overflow-hidden shadow-xl shadow-primary/10 ring-1 ring-primary/10">
              <img
                src="https://images.pexels.com/photos/8533045/pexels-photo-8533045.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Scientist working with a microscope in a laboratory"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* floating stat card */}
          <div className="absolute -bottom-5 -left-2 sm:-left-6 bg-white rounded-2xl shadow-xl shadow-primary/15 ring-1 ring-primary/10 px-5 py-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <HeartPulse />
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-foreground leading-none">5000+</div>
              <div className="text-xs text-muted-foreground mt-1">Happy Families</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeartPulse() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
    </svg>
  );
}
