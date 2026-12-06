
import { useEffect, useState } from 'react';
import { Menu, X, Phone, Sprout } from 'lucide-react';
import { BUSINESS } from '@/lib/business';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect page scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-forest-900/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <a href="#home" onClick={close} className="flex items-center gap-2.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-600">
            <Sprout className="h-6 w-6 text-white" strokeWidth={2.2} />
          </span>

          <span className="flex flex-col leading-tight">
            <span
              className={`font-display text-lg font-extrabold tracking-tight ${
                scrolled ? 'text-forest-800' : 'text-white'
              }`}
            >
              Jairam Agencies
            </span>

            <span
              className={`text-[11px] font-medium tracking-wide ${
                scrolled ? 'text-forest-600' : 'text-white/90'
              }`}
            >
              Quality Edible Seeds
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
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
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Contact */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${BUSINESS.mobileRaw}`}
            className="flex items-center gap-2 rounded-xl bg-forest-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-700"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>

          <a href="#contact" className="btn-primary">
            Contact Us
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors lg:hidden ${
            scrolled
              ? 'text-forest-700 hover:bg-forest-50'
              : 'text-white hover:bg-white/10'
          }`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-forest-100 bg-white/98 backdrop-blur-md transition-all duration-300 lg:hidden ${
          open
            ? 'max-h-[32rem] opacity-100'
            : 'max-h-0 border-transparent opacity-0'
        }`}
      >
        <ul className="mx-auto max-w-7xl space-y-1 px-4 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className="block rounded-xl px-4 py-3 text-base font-medium text-forest-700 transition-colors hover:bg-forest-50"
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
    </header>
  );
}
