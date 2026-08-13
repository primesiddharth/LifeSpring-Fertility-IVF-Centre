import { Award, Cpu, UserCheck, HeartHandshake, Building2, Lock } from "lucide-react";

const reasons = [
  { icon: Award, title: "Experienced Specialists", desc: "A team of senior fertility experts with over 15 years of clinical excellence and thousands of successful outcomes." },
  { icon: Cpu, title: "Advanced Technology", desc: "Modern embryology lab equipped with latest incubators, microscopes and time-lapse embryo monitoring systems." },
  { icon: UserCheck, title: "Personalized Treatment", desc: "Every protocol is tailored to your unique diagnosis, age and goals — never a one-size-fits-all approach." },
  { icon: HeartHandshake, title: "Compassionate Care", desc: "Dedicated counsellors and coordinators walk beside you through every emotion and every milestone." },
  { icon: Building2, title: "Modern Facilities", desc: "A calm, beautifully designed centre in Banjara Hills created to make your visits stress-free and comfortable." },
  { icon: Lock, title: "Confidential & Comfortable", desc: "Complete privacy and a welcoming atmosphere where you feel safe, respected and heard at all times." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute -top-20 -left-32 h-80 w-80 rounded-full bg-primary/8 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary/70 px-4 py-1.5 text-xs font-semibold text-primary tracking-wide uppercase">
            Why Choose LifeSpring
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight text-foreground text-balance">
            Trusted by thousands, designed around you
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Six commitments that define how we care for every individual and couple who walks
            through our doors.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="group relative rounded-3xl border border-border bg-gradient-to-br from-white to-secondary/20 p-7 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/25 transition-all duration-300 overflow-hidden"
            >
              <span className="absolute top-0 right-0 font-display text-[5rem] font-bold text-primary/5 leading-none select-none pointer-events-none translate-x-2 -translate-y-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25 transition-transform group-hover:scale-110">
                  <r.icon className="h-7 w-7" strokeWidth={1.9} />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{r.title}</h3>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
