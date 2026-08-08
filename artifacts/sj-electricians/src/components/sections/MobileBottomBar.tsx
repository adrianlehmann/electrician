import { Phone } from 'lucide-react';

export function MobileBottomBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-accent text-accent-foreground shadow-[0_-4px_10px_rgba(0,0,0,0.1)] z-50">
      <a 
        href="tel:+16507279600" 
        className="flex items-center justify-center gap-2 w-full py-4 text-lg font-bold"
      >
        <span className="text-xl">📞</span> 
        Call San Jose Electricians
      </a>
    </div>
  );
}
