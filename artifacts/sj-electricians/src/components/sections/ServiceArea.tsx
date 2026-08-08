import { MapPin } from 'lucide-react';

export function ServiceArea() {
  const areas = [
    "San Jose", "North San Jose", "Central San Jose", "South San Jose", 
    "East San Jose", "West San Jose", "Santa Clara", "Milpitas", 
    "Campbell", "Cupertino", "Sunnyvale"
  ];

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-3xl overflow-hidden shadow-sm border border-border">
          
          <div className="w-full lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-8 h-8 text-accent" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">
                Serving San Jose & Nearby Areas
              </h2>
            </div>
            <p className="text-lg text-muted-foreground mb-8">
              We provide fast, professional electrical services across Santa Clara County communities.
            </p>
            
            <div className="flex flex-wrap gap-2 mb-8">
              {areas.map((area, i) => (
                <span key={i} className="px-4 py-2 bg-secondary text-primary font-medium rounded-full text-sm">
                  {area}
                </span>
              ))}
              <span className="px-4 py-2 bg-secondary text-primary font-medium rounded-full text-sm">
                + Nearby Communities
              </span>
            </div>

            <p className="text-sm text-muted-foreground italic">
              * Serving San Jose and surrounding communities. Contact us to confirm availability in your area.
            </p>
          </div>

          <div className="w-full lg:w-1/2 h-[400px] lg:h-auto">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101408.2172159756!2d-121.96150146059624!3d37.30924962299863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fcae48af93ff5%3A0xb99d8c0aca9f717b!2sSan%20Jose%2C%20CA!5e0!3m2!1sen!2sus!4v1714594242137!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Service Area Map"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
