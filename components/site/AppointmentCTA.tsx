import { CalendarHeart, Phone } from "lucide-react";

export default function AppointmentCTA() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-teal-600 to-teal-700 px-7 py-14 sm:px-14 sm:py-20 text-center shadow-2xl shadow-primary/30">
          {/* decorative shapes */}
          <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute inset-0 bg-grid opacity-10" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-semibold text-white tracking-wide uppercase">
              Take the First Step
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white text-balance">
              Ready to Take the Next Step?
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl mx-auto">
              Book a consultation with our fertility specialists today. Your journey to
              parenthood deserves expert, compassionate care.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <CalendarHeart className="h-4.5 w-4.5" />
                Book Appointment
              </a>
              <a
                href="tel:9345678120"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/25 transition-all"
              >
                <Phone className="h-4.5 w-4.5" />
                Call 9345678120
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
