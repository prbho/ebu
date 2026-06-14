"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Plane, Clock, Shield, MapPin } from "lucide-react";

const AirportPickupPage = () => {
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
              <Plane className="w-4 h-4" />
              Airport Pickup Coordination
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Seamless U.S. airport pickup and arrival logistics.
            </h1>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-300">
              We coordinate every detail of your arrival—from terminal handoff
              to secure ground transportation—so you can start your trip with
              confidence.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/delegate"
                className="inline-flex items-center justify-center rounded-full bg-red-600 px-8 py-3 text-white font-semibold shadow-lg hover:bg-red-700 transition"
              >
                Request Pickup Support
              </Link>
              <Link
                href="/services/concierge"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3 text-white font-semibold hover:bg-white/20 transition"
              >
                Explore Concierge Support
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="grid gap-10 lg:grid-cols-3">
          {[
            {
              icon: MapPin,
              title: "Terminal Meet & Greet",
              text: "Our team meets you at arrivals, assists with luggage, and guides you to transportation.",
            },
            {
              icon: Clock,
              title: "On-time Coordination",
              text: "We monitor your flight and adjust pickup timing automatically for delays or early arrival.",
            },
            {
              icon: Shield,
              title: "Trusted Ground Transport",
              text: "Secure, vetted drivers and vehicles ensure your arrival is smooth and comfortable.",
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
            Ideal for travelers, buyers, and clients arriving in the United
            States.
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600 leading-8 mb-10">
            Whether you are visiting for a vehicle inspection, a business trip,
            or to collect a purchase, our airport pickup coordination removes
            the stress from arrival.
          </p>
          <Link
            href="/delegate"
            className="inline-flex items-center justify-center rounded-full bg-red-600 px-8 py-3 text-white font-semibold shadow-lg hover:bg-red-700 transition"
          >
            Start Your Arrival Plan
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AirportPickupPage;
