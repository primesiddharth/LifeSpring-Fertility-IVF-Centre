import { Baby, Droplets, Stethoscope, Microscope, Snowflake, PersonStanding } from "lucide-react";

const treatments = [
  {
    icon: Baby,
    title: "IVF (In Vitro Fertilization)",
    desc: "Fertilization outside the body in our advanced embryology lab, with carefully monitored embryo transfer for the best possible outcomes.",
    tag: "Most requested",
  },
  {
    icon: Droplets,
    title: "IUI (Intrauterine Insemination)",
    desc: "A gentle, less invasive option where prepared sperm is placed directly in the uterus during ovulation to improve chances of conception.",
  },
  {
    icon: Stethoscope,
    title: "Fertility Consultation",
    desc: "A comprehensive first assessment with our specialists to understand your history, run diagnostics and chart the right path forward.",
  },
  {
    icon: Microscope,
    title: "ICSI (Intracytoplasmic Sperm Injection)",
    desc: "A specialized IVF technique where a single healthy sperm is injected directly into the egg — effective for male-factor infertility.",
  },
  {
    icon: Snowflake,
    title: "Egg Freezing",
    desc: "Preserve your fertility for the future by freezing healthy eggs at their peak quality, giving you flexibility in family planning.",
  },
  {
    icon: PersonStanding,
    title: "Male Fertility Treatment",
    desc: "Detailed evaluation and targeted treatment for male-factor concerns, including hormonal, surgical and lifestyle-guided approaches.",
  },
];

export default function Treatments() {
  return (
    <section id="treatments" className="py-20 lg:py-28 bg-gradient-to-b from-secondary/40 via-secondary/20 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 -z-10" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-primary/15 px-4 py-1.5 text-xs font-semibold text-primary tracking-wide uppercase shadow-sm">
            Our Treatments
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight text-foreground text-balance">
            Comprehensive fertility care, all under one roof
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            From your first consultation to advanced assisted reproduction, our specialists
            offer a complete range of evidence-based fertility treatments.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatments.map((t) => (
            <article
              key={t.title}
              className="group relative rounded-3xl bg-white border border-border p-7 shadow-sm hover:shadow-xl hover:shadow-primary/10 hover:border-primary/25 transition-all duration-300 hover:-translate-y-1"
            >
              {t.tag && (
                <span className="absolute top-5 right-5 rounded-full bg-accent text-accent-foreground text-[11px] font-semibold px-2.5 py-1">
                  {t.tag}
                </span>
              )}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-secondary text-primary transition-all group-hover:from-primary group-hover:to-teal-600 group-hover:text-white">
                <t.icon className="h-7 w-7" strokeWidth={1.9} />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-foreground leading-snug">
                {t.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all"
              >
                Learn more
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
