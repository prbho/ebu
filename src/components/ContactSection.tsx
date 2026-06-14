import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 mb-3">
              Ready to get started
            </p>
            <h2 className="text-4xl font-bold text-slate-900 leading-tight mb-6">
              Connect with our Texas team for vehicle sourcing or auction
              support.
            </h2>
            <p className="text-base leading-8 text-slate-600 mb-8">
              Whether you need help securing a used vehicle, navigating a U.S.
              auction, or arranging pickup and delivery, our procurement team is
              ready to assist.
            </p>
            <div className="flex gap-4">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-red-50 p-3 text-red-600">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-sm font-semibold text-slate-900">
                    +1 (956) 713-3491
                  </p>
                  <p className="text-sm text-slate-600">
                    Risk-free consultation
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-red-50 p-3 text-red-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    info@errandboyusa.com
                  </p>
                  <p className="text-sm text-slate-600">
                    Send your sourcing brief anytime
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-3xl bg-yellow-400 p-10 border border-slate-200"
          >
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.24em] text-black">
                Choose your next action
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <Link
                  href="/services/vehicle-import/form"
                  className="inline-flex items-center justify-center rounded-2xl bg-red-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                  Request a Vehicle
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Get Auction Assistance
                </Link>
              </div>
              <p className="text-sm leading-7 text-black/70">
                We&apos;ll follow up with a custom plan and estimate based on
                your vehicle criteria and destination.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
