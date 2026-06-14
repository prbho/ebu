import { motion } from "framer-motion";
import {
  Award,
  Building2,
  ClipboardCheck,
  Eye,
  ShieldCheck,
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Experienced U.S. sourcing",
    description:
      "Deep familiarity with American auctions, dealer networks, and vehicle histories.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent communication",
    description:
      "Clear updates, honest pricing, and documentation at every stage.",
  },
  {
    icon: Building2,
    title: "Texas-based operations",
    description:
      "Local management in Texas ensures reliable coordination and faster response.",
  },
  {
    icon: ClipboardCheck,
    title: "Inspection support",
    description:
      "Detailed vehicle checks, condition reporting, and compliance review.",
  },
  {
    icon: Eye,
    title: "Auction access",
    description: "Direct access to U.S. online and live auction opportunities.",
  },
];

const WhySection = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 mb-3">
            Why choose Errandboy USA
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Built for trusted U.S. vehicle sourcing and auction procurement.
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-3xl border border-slate-200 bg-white p-8"
              >
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-red-50 text-red-600 mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-slate-600">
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

export default WhySection;
