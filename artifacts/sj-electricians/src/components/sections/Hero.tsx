import { Phone, ShieldCheck, Clock, Award, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-primary/85 mix-blend-multiply z-10" />
        <img 
          src="/images/hero-electrician.jpg" 
          alt="Professional Electrician in San Jose" 
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container relative z-20 mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-semibold tracking-wide uppercase"
          >
            <ShieldCheck className="w-4 h-4 text-accent" />
            San Jose's Trusted Electrical Professionals
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6"
          >
            Professional Electrical Services in San Jose
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed"
          >
            From electrical repairs and panel upgrades to EV charger installations and modern lighting, San Jose Electricians provides professional electrical services with a focus on safety, quality, and dependable workmanship.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Button asChild size="lg" variant="amber" className="text-lg">
              <a href="tel:+16507279600">
                <Phone className="w-5 h-5 mr-2" />
                Call Now — (650) 727-9600
              </a>
            </Button>
            <Button asChild size="lg" variant="whiteOutline" className="text-lg">
              <a href="#contact">Request a Quote</a>
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/20"
          >
            {[
              { icon: Star, text: "10+ Years in Business" },
              { icon: Clock, text: "Available 24/7" },
              { icon: Award, text: "Professional Service" },
              { icon: ShieldCheck, text: "Quality Workmanship" }
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-3 text-white/90">
                <badge.icon className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
