import { motion } from 'framer-motion';
import { Award, UserCheck, MessageSquare, Sparkles, DollarSign, ShieldAlert } from 'lucide-react';

export function WhyUs() {
  const reasons = [
    {
      icon: Award,
      title: "10+ Years of Experience",
      desc: "Years of experience handling complex residential electrical projects safely."
    },
    {
      icon: UserCheck,
      title: "Professional & Reliable",
      desc: "Customers consistently mention our punctuality, professionalism, and dependable service."
    },
    {
      icon: MessageSquare,
      title: "Clear Communication",
      desc: "We explain electrical issues in straightforward language so you understand the work."
    },
    {
      icon: Sparkles,
      title: "Clean Workmanship",
      desc: "Careful work inside your home with strict attention to cleanliness and detail."
    },
    {
      icon: DollarSign,
      title: "Fair & Transparent Pricing",
      desc: "Clear estimates and we help customers understand the scope of the work before starting."
    },
    {
      icon: ShieldAlert,
      title: "Safety First",
      desc: "Safe, reliable electrical installations and repairs that meet strict code requirements."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Electrical Work You Can Feel Confident About
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border"
            >
              <reason.icon className="w-10 h-10 text-accent mb-6" />
              <h3 className="text-xl font-bold text-foreground mb-3 font-serif">
                {reason.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
