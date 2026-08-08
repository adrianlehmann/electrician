import { motion } from 'framer-motion';
import { Phone, MessageSquareText, FileSearch, HardHat } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HowItWorks() {
  const steps = [
    {
      icon: Phone,
      title: "Contact Us",
      desc: "Call or submit the online service request form to reach our team."
    },
    {
      icon: MessageSquareText,
      title: "Discuss Your Needs",
      desc: "Tell us what's happening or what you'd like installed or upgraded."
    },
    {
      icon: FileSearch,
      title: "Get Your Options",
      desc: "We'll explain the recommended solution and answer your questions."
    },
    {
      icon: HardHat,
      title: "Get the Work Done",
      desc: "Our team completes the electrical work professionally and efficiently."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-16">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative mb-16">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-border -z-10" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex flex-col items-center text-center relative"
            >
              <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center mb-6 shadow-lg shadow-primary/20 border-4 border-white mx-auto">
                <step.icon className="w-8 h-8 text-accent" />
              </div>
              <div className="bg-secondary/50 rounded-full px-4 py-1 text-sm font-bold text-primary mb-4">
                Step {i + 1}
              </div>
              <h3 className="text-xl font-bold font-serif mb-3 text-foreground">{step.title}</h3>
              <p className="text-muted-foreground text-center px-4">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <Button asChild size="lg" variant="amber" className="text-lg">
          <a href="#contact">Schedule Electrical Service</a>
        </Button>
      </div>
    </section>
  );
}
