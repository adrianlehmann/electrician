import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-square md:aspect-[4/3]">
              <img 
                src="/images/about-electrician.jpg" 
                alt="Professional San Jose Electrician" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-6">
              Experienced Electrical Professionals Serving San Jose
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed mb-8">
              <p>
                With more than 10 years in business, San Jose Electricians provides professional electrical services for homeowners throughout San Jose and surrounding areas.
              </p>
              <p>
                From troubleshooting an unexpected electrical problem to upgrading an older electrical panel or installing an EV charger, our goal is to make the process straightforward and professional.
              </p>
              <p>
                Customers consistently highlight our team's communication, punctuality, workmanship, and ability to explain electrical issues clearly.
              </p>
            </div>

            <Button asChild size="lg" variant="amber" className="text-lg">
              <a href="tel:+16507279600">
                <Phone className="w-5 h-5 mr-2" />
                Talk to an Electrician
              </a>
            </Button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
