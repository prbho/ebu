import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/hero_ebu.png"
          alt="Premium vehicle sourcing background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-slate-950/55" />
      </div>

      <div className="container mx-auto px-4 relative z-10 py-28 md:py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm uppercase tracking-[0.24em] text-slate-300 mb-4">
              Premium U.S. Vehicle Sourcing & Auction Support
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
              Source quality vehicles across the United States with confidence
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              Errandboy USA LLC manages vehicle sourcing, auction bidding,
              inspections, and delivery logistics, helping clients in Texas and
              around the world buy with confidence.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/services/vehicle-import/form"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-red-600 px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-red-700 sm:w-auto"
              >
                Request a Vehicle
              </Link>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white/95 px-8 py-4 text-sm font-semibold text-slate-950 transition hover:bg-white sm:w-auto"
              >
                Get Auction Assistance
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
