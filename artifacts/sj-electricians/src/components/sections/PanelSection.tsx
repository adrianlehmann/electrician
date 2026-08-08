import { motion } from 'framer-motion';
import { Activity, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PanelSection() {
  const cards = [
    {
      icon: Activity,
      title: "Panel Repairs",
      desc: "Address breaker, wiring, and panel-related problems safely and efficiently."
    },
    {
      icon: ShieldCheck,
      title: "Panel Replacement",
      desc: "Replace outdated or problematic panels that pose safety risks to your home."
    },
    {
      icon: Zap,
      title: "Electrical Upgrades",
      desc: "Improve your home's electrical capacity for modern appliances, EV chargers, and lighting."
    }
  ];

  return (
    <section id="panels" className="py-20 md:py-32 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6"
          >
            Upgrade Your Electrical Panel With Confidence
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/80 leading-relaxed"
          >
            Older or overloaded electrical panels can limit what your home can safely handle. Our electricians can inspect your existing panel, identify potential issues, and recommend appropriate repair or upgrade options.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
                <card.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-serif">{card.title}</h3>
              <p className="text-white/70 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="amber" className="text-lg">
            <a href="#contact">Schedule an Electrical Inspection</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
