"use client";

import { serviceData } from "@/lib";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="bg-white text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-24">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_left,_rgba(248,250,252,0.25),_transparent_35%)]" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400 mb-4">
            Core solutions for U.S. vehicle procurement and auction support
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Services built for confident American vehicle sourcing.
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300">
            From vehicle procurement and auction bidding to logistics and
            concierge support, our U.S.-based team delivers a premium,
            transparent process.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-20 px-4 mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-8">
          {serviceData.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <Link href={`/${service.slug}`}>
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                    width={512}
                    height={288}
                  />
                </div>
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-semibold mb-2 text-red-600">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
