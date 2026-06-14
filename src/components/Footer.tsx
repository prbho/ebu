"use client";

import { Phone, Mail, Pin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { Separator } from "./ui/separator";

const footerServices = [
  {
    name: "Start Vehicle Importation",
    href: "/services/vehicle-import",
  },
  {
    name: "Auction Assistance",
    href: "/contact",
  },
  {
    name: "Airport Pickup Coordination",
    href: "/services/airport-pickup",
  },
  {
    name: "Consultation & Concierge",
    href: "/services/concierge",
  },
];

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logo.png"
                alt="Errandboy USA"
                width={150}
                height={50}
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Errandboy USA LLC delivers premium U.S. vehicle sourcing, auction
              assistance, and logistics for Texas and international clients.
            </p>
            <div className="flex gap-4 mt-6">
              <Link
                href="https://www.facebook.com/errandboyusa/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition"
              >
                <FaFacebookF className="w-5 h-5" />
              </Link>
              <Link
                href="https://x.com/ErrandboyUSA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition"
              >
                <FaTwitter className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.instagram.com/errandboyusa/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition"
              >
                <FaInstagram className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-red-500" />
                <div>
                  <p className="font-semibold text-slate-100">
                    +1 (956) 713-3491
                  </p>
                  <p>Texas-based procurement support</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-red-500" />
                <div>
                  <p className="font-semibold text-slate-100">
                    info@errandboyusa.com
                  </p>
                  <p>Send your sourcing brief anytime</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Pin className="w-5 h-5 text-red-500" />
                <div>
                  <p className="font-semibold text-slate-100">Edinburg, TX</p>
                  <p>U.S. logistics and auction coordination</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Our Services</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {footerServices.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="hover:text-white transition"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  USA Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  FAQ
                </Link>
              </li>
              <li>
                {/* <Link href="/sitemap" className="hover:text-white transition">
                  Sitemap
                </Link> */}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-xs text-slate-500 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Errandboy USA LLC. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Separator orientation="vertical" className="bg-slate-700" />
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
