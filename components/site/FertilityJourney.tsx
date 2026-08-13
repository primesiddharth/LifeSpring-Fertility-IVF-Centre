import { ClipboardList, Search, ClipboardCheck, Activity, Repeat } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Consultation", desc: "A warm first meeting where we listen to your history and understand your goals." },
  { icon: Search, title: "Diagnosis", desc: "Comprehensive tests for both partners to identify the root causes with precision." },
  { icon: ClipboardCheck, title: "Treatment Plan", desc: "A clear, personalized roadmap — explained step by step with no surprises." },
  { icon: Activity, title: "Treatment", desc: "Expertly delivered care using advanced technology, closely monitored throughout." },
  { icon: Repeat, title: "Follow-up", desc: "Ongoing support and guidance well beyond the treatment cycle is complete." },
];

export default function FertilityJourney() {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full bg-secondary/30 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary/70 px-4 py-1.5 text-xs font-semibold text-primary tracking-wide uppercase">
            Your Fertility Journey
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight text-foreground text-balance">
            A clear path, five calm steps
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            We make the process transparent and reassuring — here is what to expect from your
            first visit to long-term follow-up.
          </p>
        </div>

        <div className="mt-16 relative">
          {/* connecting line desktop */}
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 -z-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((s, i) => (
              <div key={s.title} className="relative flex flex-col items-center text-center group">
                <div className="relative">
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white border-2 border-primary/20 text-primary shadow-lg shadow-primary/10 transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-white group-hover:scale-105">
                    <s.icon className="h-9 w-9" strokeWidth={1.7} />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold ring-2 ring-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-base font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-[200px]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
