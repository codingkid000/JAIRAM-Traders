
import {
  Sprout,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUp,
} from 'lucide-react';

import { BUSINESS } from '@/lib/business';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

const PRODUCT_LINKS = [
  'Sesame Seeds',
  'Sunflower Seeds',
  'Pumpkin Seeds',
  'Flax Seeds',
  'Chia Seeds',
  'Groundnuts',
];

export default function Footer() {
  return (
    <footer className="relative bg-forest-900 text-cream-100">

      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${BUSINESS.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition-all hover:scale-110 hover:bg-green-600"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500/40 -z-10" />
      </a>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        <div className="grid gap-10 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-600">
                <Sprout className="h-6 w-6 text-white" strokeWidth={2.2} />
              </span>

              <span className="flex flex-col leading-tight">
                <span className="font-display text-lg font-extrabold text-white">
                  Jairam Agencies
                </span>
                <span className="text-[11px] font-medium text-cream-100/60">
                  Quality Edible Seeds
                </span>
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-cream-100/60">
              Your trusted partner for quality edible seeds in Nagercoil,
              Kanyakumari District, Tamil Nadu. Supplying a wide variety of
              carefully sourced seeds for a healthy life.
            </p>

            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-forest-200">
              Quick Links
            </h4>

            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream-100/70 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-forest-200">
              Our Products
            </h4>

            <ul className="mt-4 space-y-2.5">
              {PRODUCT_LINKS.map((product) => (
                <li key={product}>
                  <a
                    href="#products"
                    className="text-sm text-cream-100/70 transition-colors hover:text-white hover:underline"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-forest-200">
              Contact Us
            </h4>

            <ul className="mt-4 space-y-3.5">

              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-forest-300" />
                <span className="text-sm leading-relaxed text-cream-100/70">
                  {BUSINESS.addressShort}
                </span>
              </li>

              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-forest-300" />

                <div className="text-sm text-cream-100/70">
                  <a
                    href={`tel:${BUSINESS.officePhoneRaw}`}
                    className="block hover:text-white hover:underline"
                  >
                    Office: {BUSINESS.officePhone}
                  </a>

                  <a
                    href={`tel:${BUSINESS.mobileRaw}`}
                    className="block hover:text-white hover:underline"
                  >
                    Mobile: {BUSINESS.mobile}
                  </a>
                </div>
              </li>

              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-forest-300" />

                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="break-all text-sm text-cream-100/70 hover:text-white hover:underline"
                >
                  {BUSINESS.email}
                </a>
              </li>

            </ul>

            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-green-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-600"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-forest-700/50 pt-6 sm:flex-row">

          <p className="text-sm text-cream-100/50">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-1.5 text-sm font-medium text-forest-300 transition hover:text-white"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </a>

        </div>

      </div>
    </footer>
  );
}
