import {
  HeartPulse,
  MapPin,
  Phone,
  Mail,
  Clock,
  Heart,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react";
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "FAQs", href: "#faqs" },
];

const treatments = [
  { label: "IVF", href: "#treatments" },
  { label: "IUI", href: "#treatments" },
  { label: "ICSI", href: "#treatments" },
  { label: "Egg Freezing", href: "#treatments" },
  { label: "Fertility Consultation", href: "#treatments" },
  { label: "Male Fertility Treatment", href: "#treatments" },
];

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div className="lg:col-span-1">
          
            <div className="flex items-center gap-2.5">
              {/* Logo */}
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-teal-500">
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
                <span className="font-display text-lg font-bold text-white">
                  LifeSpring
                </span>

                <span className="text-[11px] font-medium uppercase tracking-wide text-primary">
                  Fertility &amp; IVF Centre
                </span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/65 max-w-xs">
              A modern fertility centre in Banjara Hills, Hyderabad, dedicated
              to compassionate care, advanced technology and the dream of
              parenthood for every family we serve.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-primary text-white/80 hover:text-white transition-colors"
                >
                  <s.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          {/* quick links */}
          <div>
            <h3 className="font-display text-base font-semibold text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/65 hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* treatments */}
          <div>
            <h3 className="font-display text-base font-semibold text-white mb-5">
              Treatments
            </h3>
            <ul className="space-y-3">
              {treatments.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/65 hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <h3 className="font-display text-base font-semibold text-white mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <span className="text-sm text-white/65 leading-relaxed">
                  15, Medical Enclave, Banjara Hills, Hyderabad – 500034
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <a
                  href="tel:9345678120"
                  className="text-sm text-white/65 hover:text-primary transition-colors"
                >
                  9345678120
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <a
                  href="mailto:care@lifespringivf.in"
                  className="text-sm text-white/65 hover:text-primary transition-colors"
                >
                  care@lifespringivf.in
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <span className="text-sm text-white/65">
                  Mon – Sat: 8:30 AM – 7:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:px-8 md:flex-row md:text-left">
          <p className="text-xs text-white/60 sm:text-sm">
            &copy; {year} LifeSpring Fertility &amp; IVF Centre. All rights
            reserved.
          </p>

          <p className="inline-flex items-center gap-1.5 text-xs text-white/50 sm:text-sm">
            Made with{" "}
            <Heart
              className="h-3.5 w-3.5 fill-primary text-primary animate-pulse"
              aria-label="love"
            />{" "}
            by{" "}
            <a
              href="https://creyotech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/70 transition-colors duration-200 hover:text-primary"
            >
              Creyotech IT Services
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
