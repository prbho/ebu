import { motion } from "framer-motion";
import Link from "next/link";
import { Car, Gavel, Plane, ShieldCheck } from "lucide-react";

const primaryServices = [
  {
    icon: Car,
    title: "Used Vehicle Procurement",
    description:
      "Source clean, auction-ready and dealer-grade pre-owned vehicles from the U.S. market.",
    href: "/services/vehicle-import",
  },
  {
    icon: Gavel,
    title: "Auction Bidding Assistance",
    description:
      "Trusted support for bidding, lot analysis and strategic purchase decisions.",
    href: "/usa",
  },
];

const secondaryServices = [
  {
    icon: Plane,
    title: "Airport Pickup Coordination",
    description:
      "Arrive with confidence — we coordinate pickup and handover logistics in the U.S.",
    href: "/services/airport-pickup",
  },
  {
    icon: ShieldCheck,
    title: "Concierge Services",
    description:
      "Premium support for customs, transport planning and client communication.",
    href: "/services/concierge",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl text-center mx-auto mb-14">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 mb-3">
            Core services
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Focused on vehicle procurement and auction support.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            We deliver the main services your business needs, with a premium
            Texas-driven process and experienced U.S. market guidance.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.25fr_1fr]">
          <div className="grid gap-6">
            {primaryServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-10"
                >
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-red-50 text-red-600 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-base leading-7 text-slate-600 mb-8">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 transition hover:text-red-700"
                  >
                    Learn more
                    <span aria-hidden="true">→</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="grid gap-6">
            {secondaryServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-3xl border border-slate-200 bg-white p-7"
                >
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-slate-100 text-slate-900 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-7 text-slate-600 mb-6">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="text-sm font-semibold text-slate-900 transition hover:text-red-600"
                  >
                    Explore service
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
