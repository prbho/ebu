import { motion } from "framer-motion";
import { Search, Gavel, ClipboardList, Truck } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Tell us the vehicle",
    description:
      "Share your make, model, budget, auction preferences, and delivery goals.",
  },
  {
    icon: Gavel,
    title: "We source or bid",
    description:
      "Our team evaluates U.S. inventory and bids with precision on your behalf.",
  },
  {
    icon: ClipboardList,
    title: "Inspection & confirmation",
    description:
      "We verify condition, history, and prepare a detailed report before purchase.",
  },
  {
    icon: Truck,
    title: "Delivery coordination",
    description:
      "We arrange secure transport, customs support, and delivery to your destination.",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm uppercase tracking-[0.24em] text-gray-500 mb-3">
            Simple procurement process
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            A straightforward 4-step process for confident vehicle sourcing.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-900 text-white mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
