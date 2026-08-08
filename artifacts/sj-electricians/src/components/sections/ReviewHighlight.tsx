import { Quote, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ReviewHighlight() {
  return (
    <section className="bg-foreground text-white py-24 relative overflow-hidden">
      <div className="absolute -top-24 -left-24 text-white/5">
        <Quote className="w-64 h-64 rotate-180" />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-10 leading-tight">
          Electrical Problems Can Be Stressful. <span className="text-accent">Your Electrician Shouldn't Be.</span>
        </h2>
        <blockquote className="text-xl md:text-2xl text-white/90 leading-relaxed font-light italic mb-12">
          "Customers consistently describe their experience as professional, efficient, communicative, and reassuring — from complicated panel upgrades to smaller electrical repairs."
        </blockquote>
        <Button asChild size="lg" variant="amber" className="text-lg">
          <a href="tel:+16507279600">
            <Phone className="w-5 h-5 mr-2" />
            Call San Jose Electricians
          </a>
        </Button>
      </div>
    </section>
  );
}
