import { useEffect, useState } from 'react';
<<<<<<< HEAD
import { Menu, X, Phone, Sprout } from 'lucide-react';
import { BUSINESS } from '@/lib/business';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
=======
import { Menu, X, Phone, Leaf } from 'lucide-react';
import { business } from '@/data/products';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Choose Us', href: '#why' },
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
<<<<<<< HEAD
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-forest-900/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#home" onClick={close} className="flex items-center gap-2.5">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
              scrolled ? 'bg-forest-600' : 'bg-forest-600/90 backdrop-blur'
            }`}
          >
            <Sprout className="h-6 w-6 text-white" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className={`font-display text-lg font-extrabold tracking-tight transition-colors ${
                scrolled ? 'text-forest-800' : 'text-white'
              }`}
            >
              Jairam agencies
            </span>
            <span
              className={`text-[11px] font-medium tracking-wide transition-colors ${
                scrolled ? 'text-forest-600' : 'text-cream-100/90'
              }`}
            >
              Quality Edible Seeds
=======
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream-50/90 shadow-soft backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-page flex h-20 items-center justify-between">
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-2.5" aria-label="Jairam Traders home">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-700 text-cream-50 shadow-soft transition-transform duration-300 group-hover:scale-105">
            <Leaf className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-wide text-brand-900">
              JAIRAM
            </span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-brand-600">
              Traders
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
            </span>
          </span>
        </a>

        {/* Desktop nav */}
<<<<<<< HEAD
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-forest-700 hover:bg-forest-50 hover:text-forest-800'
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
=======
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-sm font-medium text-brand-800 transition-colors hover:text-brand-600"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-brand-600 transition-all duration-300 group-hover:w-full" />
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
              </a>
            </li>
          ))}
        </ul>

<<<<<<< HEAD
        {/* Desktop CTA */}
        <a
          href={`tel:${BUSINESS.mobileRaw}`}
          className="hidden items-center gap-2 rounded-xl bg-forest-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-forest-600/20 transition-all hover:bg-forest-700 hover:shadow-lg hover:shadow-forest-600/30 lg:flex"
        >
          <Phone className="h-4 w-4" strokeWidth={2.2} />
          Call Now
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors lg:hidden ${
            scrolled ? 'text-forest-700 hover:bg-forest-50' : 'text-white hover:bg-white/10'
          }`}
          aria-label="Toggle menu"
=======
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${business.mobile.replace(/\s/g, '')}`}
            className="flex items-center gap-2 text-sm font-medium text-brand-800 transition-colors hover:text-brand-600"
          >
            <Phone className="h-4 w-4" />
            {business.mobile}
          </a>
          <a href="#contact" className="btn-primary">
            Contact Us
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-11 w-11 items-center justify-center rounded-lg text-brand-800 transition-colors hover:bg-brand-100 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
<<<<<<< HEAD
      {open && (
        <div className="border-t border-forest-100 bg-white/98 backdrop-blur-md lg:hidden">
          <ul className="mx-auto max-w-7xl space-y-1 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-forest-700 transition-colors hover:bg-forest-50 hover:text-forest-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={`tel:${BUSINESS.mobileRaw}`}
                onClick={close}
                className="flex items-center justify-center gap-2 rounded-xl bg-forest-600 px-4 py-3 text-base font-semibold text-white"
              >
                <Phone className="h-5 w-5" />
                Call {BUSINESS.mobile}
              </a>
            </li>
          </ul>
        </div>
      )}
=======
      <div
        className={`overflow-hidden bg-cream-50/98 backdrop-blur-md transition-[max-height,opacity] duration-400 lg:hidden ${
          open ? 'max-h-[28rem] opacity-100 shadow-soft' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="container-page flex flex-col gap-1 py-4">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-base font-medium text-brand-800 transition-colors hover:bg-brand-100 hover:text-brand-600"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-2 flex flex-col gap-3 px-2">
            <a
              href={`tel:${business.mobile.replace(/\s/g, '')}`}
              className="flex items-center gap-2 px-2 py-2 text-sm font-medium text-brand-800"
            >
              <Phone className="h-4 w-4 text-brand-600" />
              {business.mobile}
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Contact Us
            </a>
          </li>
        </ul>
      </div>
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
    </header>
  );
}
