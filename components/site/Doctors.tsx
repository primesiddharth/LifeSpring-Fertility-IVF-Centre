import { GraduationCap, Stethoscope, Linkedin } from "lucide-react";

const doctors = [
  {
    name: "Dr. Ananya Reddy",
    role: "IVF & Reproductive Medicine Specialist",
    qual: "MD, DGO, Fellowship in Reproductive Medicine",
    exp: "18+ years",
    img: "https://images.pexels.com/photos/8459997/pexels-photo-8459997.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
  {
    name: "Dr. Vikram Rao",
    role: "Consultant Andrologist & Embryologist",
    qual: "MS, PhD in Clinical Embryology",
    exp: "16+ years",
    img: "https://images.pexels.com/photos/32254658/pexels-photo-32254658.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
  {
    name: "Dr. Meera Krishnan",
    role: "Fertility Specialist & Gynecologist",
    qual: "MD, MRCOG (UK)",
    exp: "14+ years",
    img: "https://images.pexels.com/photos/32254667/pexels-photo-32254667.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
  {
    name: "Dr. Arjun Nair",
    role: "Reproductive Endocrinologist",
    qual: "MD, DM in Endocrinology",
    exp: "12+ years",
    img: "https://images.pexels.com/photos/15962798/pexels-photo-15962798.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  },
];

export default function Doctors() {
  return (
    <section id="doctors" className="py-20 lg:py-28 bg-gradient-to-b from-white to-secondary/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-primary/15 px-4 py-1.5 text-xs font-semibold text-primary tracking-wide uppercase shadow-sm">
            Meet Our Specialists
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight text-foreground text-balance">
            The experts guiding your journey
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Our team of senior fertility specialists, embryologists and counsellors bring
            decades of combined experience and genuine warmth to your care.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc) => (
            <article
              key={doc.name}
              className="group rounded-3xl bg-white border border-border overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/15 hover:border-primary/25 transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/0 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4 flex items-center gap-2">
                  <span className="rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[11px] font-semibold text-primary inline-flex items-center gap-1.5">
                    <Stethoscope className="h-3.5 w-3.5" />
                    {doc.exp}
                  </span>
                  <span className="ml-auto h-9 w-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <Linkedin className="h-4.5 w-4.5" />
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-foreground leading-snug">{doc.name}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">{doc.role}</p>
                <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed inline-flex items-start gap-1.5">
                  <GraduationCap className="h-4 w-4 mt-px shrink-0 text-primary/70" />
                  {doc.qual}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
