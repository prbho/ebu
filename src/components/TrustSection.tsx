import { motion } from "framer-motion";
import { Building2, ShieldCheck, Globe2, Scale } from "lucide-react";

const trustHighlights = [
  {
    icon: Building2,
    title: "Texas LLC Operations",
    description:
      "Errandboy USA LLC is registered and operates with Texas business standards in mind.",
  },
  {
    icon: ShieldCheck,
    title: "Auction Expertise",
    description:
      "Trusted support for live and online auction bidding across U.S. vehicle marketplaces.",
  },
  {
    icon: Scale,
    title: "Transparent Procurement",
    description:
      "Clear cost estimates, vehicle reports, and updates through every stage of sourcing.",
  },
  {
    icon: Globe2,
    title: "International Client Support",
    description:
      "We serve U.S. buyers and overseas clients with the same streamlined, premium process.",
  },
];

const TrustSection = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 mb-3">
            Trusted vehicle sourcing from Texas
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Premium procurement backed by proven auction and logistics
            expertise.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {trustHighlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-3xl border border-slate-200 bg-white p-8"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-red-50 text-red-600 mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
