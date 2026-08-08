import { AlertTriangle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function EmergencyBanner() {
  return (
    <section className="bg-accent text-accent-foreground py-6 border-b-4 border-primary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="bg-white/20 p-3 rounded-full shrink-0">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-serif font-bold mb-1">
                Electrical Problem? We're Available 24/7.
              </h2>
              <p className="font-medium opacity-90 max-w-2xl">
                Whether you're dealing with an electrical issue, need a repair, or are planning an upgrade, our team is available around the clock.
              </p>
            </div>
          </div>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0 w-full lg:w-auto">
            <a href="tel:+16507279600">
              <Phone className="w-5 h-5 mr-2" />
              Call (650) 727-9600
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
