"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, Heart, ClipboardCheck } from "lucide-react";

const ConciergePage = () => {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-slate-950 text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-2 mb-6 text-sm uppercase tracking-[0.3em] text-slate-200">
              <Sparkles className="w-4 h-4" />
              Concierge Services
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Personalized U.S. concierge support for every travel and logistics
              need.
            </h1>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-300">
              From customs planning to travel coordination and arrival support,
              we provide attentive service that keeps your itinerary moving.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/delegate"
                className="inline-flex items-center justify-center rounded-full bg-red-600 px-8 py-3 text-white font-semibold shadow-lg hover:bg-red-700 transition"
              >
                Request Concierge Support
              </Link>
              <Link
                href="/services/airport-pickup"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3 text-white font-semibold hover:bg-white/20 transition"
              >
                View Airport Pickup
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="grid gap-10 lg:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Custom Logistics Planning",
              text: "We align travel, transport, and customs requirements with one tailored plan.",
            },
            {
              icon: Heart,
              title: "High-touch Service",
              text: "Your request is managed by a dedicated team that keeps communication clear and timely.",
            },
            {
              icon: ClipboardCheck,
              title: "End-to-end Support",
              text: "From booking to handoff, we coordinate every step so you can stay focused on your priorities.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-slate-200 p-8 shadow-sm"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                  <Icon className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-900 mb-3">
                  {item.title}
                </h2>
                <p className="text-slate-600 leading-7">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Concierge services designed for premium arrivals and logistics.
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600 leading-8 mb-10">
            Whether you need help with customs paperwork, personalized
            transfers, or detailed transport planning, our U.S. team is ready to
            assist.
          </p>
          <Link
            href="/delegate"
            className="inline-flex items-center justify-center rounded-full bg-red-600 px-8 py-3 text-white font-semibold shadow-lg hover:bg-red-700 transition"
          >
            Start Concierge Planning
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ConciergePage;
