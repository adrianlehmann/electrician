import { motion } from 'framer-motion';
import { 
  Zap, 
  Activity, 
  Car, 
  Wrench, 
  Lightbulb, 
  Fan, 
  ToggleLeft, 
  MoveRight, 
  Power, 
  ShieldAlert, 
  Home, 
  Lock 
} from 'lucide-react';

const services = [
  {
    icon: Activity,
    title: "Electrical Panel Repair",
    desc: "Diagnose and repair panel problems including breaker and wiring issues."
  },
  {
    icon: Zap,
    title: "Electrical Panel Replacement & Upgrades",
    desc: "Upgrade outdated panels for safety, reliability, and modern capacity."
  },
  {
    icon: Car,
    title: "EV Charger Installation",
    desc: "Professional home EV charger installation; we help you understand your options."
  },
  {
    icon: Wrench,
    title: "Electrical Repairs",
    desc: "Professional troubleshooting and repair throughout the home."
  },
  {
    icon: Lightbulb,
    title: "Lighting Installation",
    desc: "Pendant, recessed, ceiling, outdoor fixtures, and custom layouts."
  },
  {
    icon: Fan,
    title: "Ceiling Fan Installation",
    desc: "Including locations requiring new wiring safely installed."
  },
  {
    icon: ToggleLeft,
    title: "Outlet & Switch Installation",
    desc: "New outlets and switches or replacing outdated components."
  },
  {
    icon: MoveRight,
    title: "Outlet & Switch Relocation",
    desc: "Move during remodeling or home improvements professionally."
  },
  {
    icon: Home,
    title: "Ground Wire Installation",
    desc: "Install and repair grounding systems for home safety."
  },
  {
    icon: Power,
    title: "Electrical Power Restoration",
    desc: "Diagnose issues and restore power quickly and safely."
  },
  {
    icon: ShieldAlert,
    title: "Fixture Installation & Repair",
    desc: "Professional installation, replacement, and repair of all fixtures."
  },
  {
    icon: Lock,
    title: "Security System Installation",
    desc: "Electrical support and wiring for residential security systems."
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Complete Electrical Services for Your Home
          </h2>
          <p className="text-lg text-muted-foreground">
            From small repairs to major electrical upgrades, our experienced team can help keep your home safe, functional, and up to date.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-border hover:shadow-md hover:border-accent/50 transition-all group"
            >
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3 font-serif">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
