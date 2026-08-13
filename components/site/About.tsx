import { HeartHandshake, Microscope, Users, ShieldCheck } from "lucide-react";

const pillars = [
  { icon: HeartHandshake, title: "Compassionate Approach", desc: "We treat every family with empathy, dignity and unwavering emotional support." },
  { icon: Microscope, title: "Advanced Technology", desc: "State-of-the-art embryology lab and modern reproductive science at work." },
  { icon: Users, title: "Personalized Care", desc: "Treatment plans tailored to your unique medical and personal circumstances." },
  { icon: ShieldCheck, title: "Ethical Practice", desc: "Transparent, honest guidance — always putting your wellbeing first." },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-40 -right-32 h-72 w-72 rounded-full bg-accent/30 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* image side */}
        <div className="relative order-2 lg:order-1">
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/15 ring-1 ring-primary/10 aspect-[4/5] sm:aspect-[5/5] max-w-md mx-auto lg:mx-0">
            <img
              src="https://images.pexels.com/photos/7108325/pexels-photo-7108325.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Healthcare professionals at LifeSpring clinic reception"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white rounded-2xl shadow-xl ring-1 ring-primary/10 p-5 max-w-[220px]">
            <div className="font-display text-3xl font-bold text-primary leading-none">98%</div>
            <div className="text-sm text-muted-foreground mt-2">
              Patient satisfaction rating from our fertility families
            </div>
          </div>
        </div>

        {/* text side */}
        <div className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary/70 px-4 py-1.5 text-xs font-semibold text-primary tracking-wide uppercase">
            About LifeSpring
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight text-foreground text-balance">
            A modern fertility centre built around hope, science &amp; you
          </h2>
          <p className="mt-5 text-base text-muted-foreground leading-relaxed">
            LifeSpring Fertility &amp; IVF Centre, located in the heart of Banjara Hills,
            Hyderabad, is dedicated to helping individuals and couples realise their dream of
            parenthood. Our centre brings together a team of highly experienced fertility
            specialists, embryologists and counsellors under one roof.
          </p>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            We believe fertility treatment is not just a medical procedure — it is a deeply
            personal journey. That is why every plan we create is shaped around your story,
            supported by advanced technology and delivered with genuine compassion in a calm,
            confidential environment.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-border bg-gradient-to-br from-white to-secondary/30 p-5 hover:shadow-lg hover:shadow-primary/10 hover:border-primary/20 transition-all"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                  <p.icon className="h-5.5 w-5.5" />
                </div>
                <h3 className="font-semibold text-foreground text-[15px]">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
