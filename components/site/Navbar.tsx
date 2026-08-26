"use client";

import { useState, useEffect } from "react";
import { Menu, X, HeartPulse, CalendarHeart } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Doctors", href: "#doctors" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-lg shadow-[0_4px_30px_-12px_rgba(13,148,136,0.25)] border-b border-primary/10"
          : "bg-transparent",
      )}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">

        <a
          href="#home"
          className="group flex items-center gap-2.5"
          aria-label="LifeSpring Home"
        >
          {/* Logo */}
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-teal-600 shadow-lg shadow-primary/30 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/logo.jpg"
              alt="LifeSpring Fertility & IVF Centre logo"
              fill
              priority
              className="object-contain"
              sizes="44px"
            />
          </span>

          {/* Brand */}
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
              LifeSpring
            </span>

            <span className="text-[11px] font-medium uppercase tracking-wide text-primary">
              Fertility &amp; IVF Centre
            </span>
          </span>
        </a>
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-foreground/75 hover:text-primary hover:bg-secondary/60 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 hover:shadow-primary/40 transition-all hover:-translate-y-0.5"
          >
            <CalendarHeart className="h-4 w-4" />
            Book Appointment
          </a>
        </div>
        <button
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/70 text-foreground"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-primary/10 bg-white/95 backdrop-blur-lg">
          <ul className="px-5 py-4 space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-foreground/80 hover:bg-secondary/70 hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25"
              >
                <CalendarHeart className="h-4 w-4" />
                Book Appointment
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
