export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-16 pb-24 md:pb-8 border-t-4 border-accent">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">
              San Jose Electricians
            </h3>
            <p className="text-white/60 mb-6">
              Professional, reliable, and safe electrical services for San Jose homeowners.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Contact</h4>
            <address className="not-italic text-white/70 space-y-3">
              <p>1146 N Capitol Ave #285<br />San Jose, CA 95132</p>
              <p>
                <a href="tel:+16507279600" className="text-accent hover:text-white transition-colors font-bold text-lg">
                  (650) 727-9600
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                Open 24 hours
              </p>
            </address>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white/70">
              <li><a href="#home" className="hover:text-accent transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#ev-chargers" className="hover:text-accent transition-colors">EV Charger Installation</a></li>
              <li><a href="#panels" className="hover:text-accent transition-colors">Electrical Panels</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-white/70">
              <li><a href="#reviews" className="hover:text-accent transition-colors">Reviews</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
          <p>© {currentYear} San Jose Electricians. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
