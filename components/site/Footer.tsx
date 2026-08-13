import { HeartPulse, MapPin, Phone, Mail, Clock, Heart, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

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
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-teal-500 text-white">
                <HeartPulse className="h-6 w-6" strokeWidth={2.2} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-lg font-bold text-white">LifeSpring</span>
                <span className="text-[11px] font-medium tracking-wide text-primary uppercase">Fertility &amp; IVF Centre</span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/65 max-w-xs">
              A modern fertility centre in Banjara Hills, Hyderabad, dedicated to compassionate
              care, advanced technology and the dream of parenthood for every family we serve.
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
            <h3 className="font-display text-base font-semibold text-white mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-white/65 hover:text-primary transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* treatments */}
          <div>
            <h3 className="font-display text-base font-semibold text-white mb-5">Treatments</h3>
            <ul className="space-y-3">
              {treatments.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-white/65 hover:text-primary transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <h3 className="font-display text-base font-semibold text-white mb-5">Contact</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <span className="text-sm text-white/65 leading-relaxed">
                  15, Medical Enclave, Banjara Hills, Hyderabad – 500034
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <a href="tel:9345678120" className="text-sm text-white/65 hover:text-primary transition-colors">
                  9345678120
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <a href="mailto:care@lifespringivf.in" className="text-sm text-white/65 hover:text-primary transition-colors">
                  care@lifespringivf.in
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <span className="text-sm text-white/65">Mon – Sat: 8:30 AM – 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-7 flex flex-col items-center gap-2 text-center">
          <p className="text-sm text-white/70">
            &copy; {year} LifeSpring Fertility &amp; IVF Centre. All rights reserved.
          </p>
          <p className="text-sm text-white/60 inline-flex items-center gap-1.5">
            Made with{" "}
            <Heart className="h-4 w-4 text-primary animate-pulse-slow fill-primary" />
            {" "}by Creyotech
          </p>
        </div>
      </div>
    </footer>
  );
}
