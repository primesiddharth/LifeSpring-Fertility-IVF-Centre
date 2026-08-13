import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "How do I know if I should see a fertility specialist?",
    a: "If you are under 35 and have been trying to conceive for over a year, or 35+ and have been trying for six months, it is a good time to consult a specialist. Earlier evaluation is also recommended if you have irregular cycles, known reproductive conditions or a history of miscarriage.",
  },
  {
    q: "Is IVF the only option available at LifeSpring?",
    a: "Not at all. IVF is one of many treatments we offer. Depending on your diagnosis, our specialists may recommend IUI, ovulation induction, ICSI, egg freezing or simpler medical management. We always begin with the least invasive effective option.",
  },
  {
    q: "How successful is IVF treatment?",
    a: "Success rates depend on several factors including age, egg quality, sperm health and the specific cause of infertility. Our centre maintains consistently strong outcomes, and we will give you an honest, individualized assessment during your consultation.",
  },
  {
    q: "Is fertility treatment confidential?",
    a: "Absolutely. Your privacy and dignity are paramount. All consultations, records and treatments are kept strictly confidential, and our facility is designed to ensure a discreet and comfortable experience at every visit.",
  },
  {
    q: "How long does one IVF cycle take?",
    a: "A complete IVF cycle typically takes about 4 to 6 weeks from ovarian stimulation to embryo transfer. Your specialist will give you a detailed timeline based on your personalized protocol before starting treatment.",
  },
  {
    q: "Do you treat male-factor infertility?",
    a: "Yes. We have a dedicated andrology team and offer comprehensive male fertility evaluation and treatment, including hormonal therapy, surgical options and advanced techniques like ICSI for male-factor concerns.",
  },
];

export default function FAQ() {
  return (
    <section id="faqs" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-accent/30 blur-3xl -z-10" />

      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary/70 px-4 py-1.5 text-xs font-semibold text-primary tracking-wide uppercase">
            <HelpCircle className="h-3.5 w-3.5" />
            Common Questions
          </span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight text-foreground text-balance">
            Fertility treatment, clearly answered
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Here are answers to some of the questions we hear most often. For anything else,
            our team is always happy to help.
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-10 space-y-3" defaultValue="item-0">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-2xl border border-border bg-gradient-to-br from-white to-secondary/20 px-5 transition-shadow data-[state=open]:shadow-lg data-[state=open]:shadow-primary/10 data-[state=open]:border-primary/25"
            >
              <AccordionTrigger className="text-left font-display text-base sm:text-lg font-semibold text-foreground hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
