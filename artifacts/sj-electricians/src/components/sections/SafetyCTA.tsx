import { AlertCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function SafetyCTA() {
  return (
    <section className="bg-foreground text-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
        <div className="inline-flex items-center justify-center p-4 bg-destructive/20 text-destructive rounded-full mb-8">
          <AlertCircle className="w-10 h-10" />
        </div>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
          Don't Ignore an Electrical Problem
        </h2>
        <p className="text-xl text-white/80 mb-10 leading-relaxed max-w-2xl mx-auto">
          Electrical problems can become bigger problems when they're left unresolved. If something doesn't seem right, have a professional evaluate it immediately.
        </p>
        <Button asChild size="lg" variant="amber" className="text-lg">
          <a href="tel:+16507279600">
            <Phone className="w-5 h-5 mr-2" />
            Call an Electrician — (650) 727-9600
          </a>
        </Button>
      </div>
    </section>
  );
}
