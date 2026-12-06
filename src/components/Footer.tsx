<<<<<<< HEAD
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
      {/* WhatsApp floating button */}
      <a
        href={`https://wa.me/${BUSINESS.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl shadow-green-500/30 transition-all hover:scale-110 hover:bg-green-600"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500/40" />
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
                <span className="font-display text-lg font-extrabold text-white">Jairam agencies</span>
                <span className="text-[11px] font-medium text-cream-100/60">Quality Edible Seeds</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream-100/60">
              Your trusted partner for quality edible seeds in Nagercoil,
              Kanyakumari District, Tamil Nadu. Supplying a wide variety of
              carefully sourced seeds for a healthy life.
            </p>
=======
import { Leaf, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { business, products } from '@/data/products';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Choose Us', href: '#why' },
  { label: 'Contact', href: '#contact' },
];

const whatsappUrl = `https://wa.me/${business.whatsapp}`;

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-cream-100">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-700 text-cream-50">
                <Leaf className="h-6 w-6" strokeWidth={2.2} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold text-cream-50">
                  JAIRAM
                </span>
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-brand-300">
                  Traders
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-100/70">
              Your trusted destination for quality edible seeds. Carefully
              sourced, cleaned and graded for homes and businesses.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1da851]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
          </div>

          {/* Quick links */}
          <div>
<<<<<<< HEAD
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
=======
            <h4 className="font-display text-base font-semibold text-cream-50">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-cream-100/70 transition-colors hover:text-cream-50 hover:underline"
                  >
                    {l.label}
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
                  </a>
                </li>
              ))}
            </ul>
          </div>

<<<<<<< HEAD
          {/* Products */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-forest-200">
              Products
            </h4>
            <ul className="mt-4 space-y-2.5">
              {PRODUCT_LINKS.map((p) => (
                <li key={p}>
                  <a
                    href="#products"
                    className="text-sm text-cream-100/70 transition-colors hover:text-white hover:underline"
                  >
                    {p}
=======
          {/* Product links */}
          <div>
            <h4 className="font-display text-base font-semibold text-cream-50">
              Our Products
            </h4>
            <ul className="mt-5 grid grid-cols-1 gap-3">
              {products.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <a
                    href="#products"
                    className="text-sm text-cream-100/70 transition-colors hover:text-cream-50 hover:underline"
                  >
                    {p.name}
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
<<<<<<< HEAD
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-forest-200">
              Contact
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
                  <a href={`tel:${BUSINESS.officePhoneRaw}`} className="block hover:text-white hover:underline">
                    Office: {BUSINESS.officePhone}
                  </a>
                  <a href={`tel:${BUSINESS.mobileRaw}`} className="block hover:text-white hover:underline">
                    Mobile: {BUSINESS.mobile}
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-forest-300" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-sm text-cream-100/70 hover:text-white hover:underline"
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

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-forest-700/50 pt-6 sm:flex-row">
          <p className="text-sm text-cream-100/50">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="flex items-center gap-1.5 text-sm font-medium text-forest-300 transition hover:text-white"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </a>
=======
            <h4 className="font-display text-base font-semibold text-cream-50">
              Contact
            </h4>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 text-sm text-cream-100/70">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
                <span>{business.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-cream-100/70">
                <Phone className="h-5 w-5 shrink-0 text-brand-300" />
                <a
                  href={`tel:${business.mobile.replace(/\s/g, '')}`}
                  className="transition-colors hover:text-cream-50"
                >
                  {business.mobile}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-cream-100/70">
                <Mail className="h-5 w-5 shrink-0 text-brand-300" />
                <a
                  href={`mailto:${business.email}`}
                  className="break-all transition-colors hover:text-cream-50"
                >
                  {business.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-800/60 pt-6">
          <p className="text-center text-xs text-cream-100/55">
            © {new Date().getFullYear()} Jairam Traders. All rights reserved.
            Premium Edible Seeds · Nagercoil, Tamil Nadu, India.
          </p>
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
        </div>
      </div>
    </footer>
  );
}
