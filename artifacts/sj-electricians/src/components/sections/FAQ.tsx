import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What electrical services do you provide?",
    answer: "We provide residential electrical repairs, panel repairs and upgrades, EV charger installation, lighting installation, ceiling fan installation, outlet and switch installation, troubleshooting, grounding work, and other electrical services."
  },
  {
    question: "Are you available 24 hours?",
    answer: "Yes. Our team is available 24 hours a day, 7 days a week for electrical emergencies and standard service calls."
  },
  {
    question: "Do you install EV chargers?",
    answer: "Yes. EV charger installation is one of our featured services. We can evaluate your panel capacity and install the proper connection for all major EV brands."
  },
  {
    question: "Can you upgrade an old electrical panel?",
    answer: "Yes. We specialize in electrical panel repair, replacement, and upgrading services to ensure your home meets modern safety standards and power demands."
  },
  {
    question: "Can you install ceiling fans where there is no existing wiring?",
    answer: "Yes. We provide complete fan installation, including safely running new electrical wiring and installing properly rated ceiling boxes where none currently exist."
  },
  {
    question: "Can you install new outlets?",
    answer: "Yes. We offer new electrical outlet and switch installation, as well as relocation services for remodeling projects."
  },
  {
    question: "Do you provide electrical troubleshooting?",
    answer: "Yes. Our experienced electricians excel at general electrical repairs and complex troubleshooting to find and fix hidden electrical issues."
  },
  {
    question: "How do I get an estimate?",
    answer: "You can call us at (650) 727-9600 anytime, or submit our online service request form to discuss your project and get a clear, fair estimate."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-border">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
