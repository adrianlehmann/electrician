import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    service: "Panel Upgrade",
    text: "The crew that came out to do the main panel installation were professional and efficient, they worked hard to get the job done. They were careful and left the workspace clean once they were done. Once the panel was installed they restored power throughout the house."
  },
  {
    service: "EV Charger Installation",
    text: "I needed an EV charger installed. They explained my options clearly, gave me a fair quote, did a clean installation, and even added an extra outlet. Really happy with the service."
  },
  {
    service: "Breaker Repair",
    text: "I had a loose breaker causing problems. They got me an appointment quickly, diagnosed the issue, fixed it, and did a safety check. Fast and professional."
  },
  {
    service: "Ceiling Fan Installation",
    text: "Had ceiling fans installed in two rooms where there was no existing wiring. They handled everything including running new wiring and fixtures. Great work."
  },
  {
    service: "Electrical Panel + Surge Protection",
    text: "Got the electrical panel upgraded and a whole-house surge protector installed. The electricians were knowledgeable and the work was done well."
  },
  {
    service: "Lighting Installation",
    text: "Had new ceiling lights installed throughout the house. The electrician was professional, knowledgeable, and did excellent work."
  },
  {
    service: "Electrical Troubleshooting",
    text: "Had an issue with electric heat not working. They found a faulty wire quickly and fixed it the same visit. Quick and professional."
  },
  {
    service: "Holiday Lighting",
    text: "They installed my holiday lights professionally and made sure everything was done safely and tidily. Would definitely hire again."
  }
];

export function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Trusted by San Jose Homeowners
          </h2>
          <p className="text-lg text-muted-foreground">
            See why customers continue to recommend San Jose Electricians.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-border flex flex-col h-full"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <h3 className="font-bold text-foreground mb-3">{review.service}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed italic flex-grow">
                "{review.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
