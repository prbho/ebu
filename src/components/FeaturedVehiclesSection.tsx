import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const inventory = [
  {
    name: "2021 Mercedes Benz E-Class Coupe",
    price: "$18,500",
    range: "Well-maintained coupe sourced from a U.S. auction partner.",
    image: "/cars/Benz-E-class.png",
    badge: "Sedan / Bid Support",
  },
  {
    name: "2021 Ford F-150 XLT",
    price: "$24,900",
    range: "Auction-ready pickup with strong resale value",
    image: "/cars/2021-Ford F-150XLT.png",
    badge: "Truck / Auction",
  },
  {
    name: "2021 Lexus RX 350",
    price: "$27,900",
    range: "Premium crossover with full inspection and U.S. market provenance.",
    image: "/cars/2021-Lexus-RX-350.png",
    badge: "Luxury / Inspection",
  },
];

const FeaturedVehiclesSection = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 mb-3">
              Featured auction opportunities
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              Select US vehicles ready for secure sourcing.
            </h2>
          </div>
          <Link
            href="/services/vehicle-import"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-slate-400 hover:bg-slate-100"
          >
            View full auction listings
          </Link>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          {inventory.map((vehicle, index) => (
            <motion.div
              key={vehicle.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white"
            >
              <div className="relative h-64 overflow-hidden bg-slate-950">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-red-700">
                  {vehicle.badge}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-slate-900">
                  {vehicle.name}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-6">
                  {vehicle.range}
                </p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className="text-xl font-semibold text-slate-900">
                    {vehicle.price}
                  </span>
                  <Link
                    href="/services/vehicle-import"
                    className="text-sm font-semibold text-red-600 transition hover:text-red-700"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedVehiclesSection;
