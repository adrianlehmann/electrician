import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function EVSection() {
  const highlights = [
    "Professional installation",
    "Proper electrical connections",
    "Panel capacity evaluation",
    "Clean installation",
    "Clear explanation of your options"
  ];

  return (
    <section id="ev-chargers" className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-square md:aspect-video lg:aspect-[4/5]">
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10" />
              <img 
                src="/images/ev-charger.jpg" 
                alt="Modern home EV charger installation" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-20">
                <p className="text-white font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  Ready for all major EV brands
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-6">
              Power Your EV at Home
            </h2>
            <p className="text-xl font-medium text-foreground mb-4">
              Make charging more convenient with a professionally installed home EV charger.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Our team can evaluate your existing electrical panel, discuss your charging needs, and install the appropriate electrical connection for your EV charger.
            </p>

            <ul className="space-y-4 mb-10">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <Button asChild size="lg" variant="amber" className="text-lg w-full sm:w-auto">
              <a href="#contact">Get an EV Charger Quote</a>
            </Button>
            
            <p className="text-sm text-muted-foreground mt-6 italic">
              * Electrical installation requirements vary by home and charger. A professional evaluation is recommended before installation.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
