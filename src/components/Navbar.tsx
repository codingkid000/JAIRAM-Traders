import { useEffect, useState } from 'react';
import { Menu, X, Phone, Sprout } from 'lucide-react';
import { BUSINESS } from '@/lib/business';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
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
            </span>
          </span>
        </a>

        {/* Desktop nav */}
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
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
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
    </header>
  );
}
