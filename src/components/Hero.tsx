<<<<<<< HEAD
import { ArrowRight, Phone, Sprout, Leaf, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '@/lib/business';

const HERO_IMG =
  'https://images.pexels.com/photos/15182672/pexels-photo-15182672.jpeg?auto=compress&cs=tinysrgb&w=1600';
const HERO_IMG_SMALL =
  'https://images.pexels.com/photos/15182672/pexels-photo-15182672.jpeg?auto=compress&cs=tinysrgb&w=800';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          srcSet={`${HERO_IMG_SMALL} 800w, ${HERO_IMG} 1600w`}
          sizes="100vw"
          alt="Hands holding seeds over fertile soil"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-forest-900/85 via-forest-800/70 to-forest-700/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 via-transparent to-forest-900/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8 lg:pt-32">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex animate-fade-in items-center gap-2 rounded-full border border-cream-100/20 bg-white/10 px-4 py-2 backdrop-blur-md">
            <Sprout className="h-4 w-4 text-forest-200" />
            <span className="text-sm font-medium text-cream-100">
              Trusted Edible Seeds Supplier in Tamil Nadu
            </span>
          </div>

          <h1
            className="animate-fade-up font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ animationDelay: '0.1s' }}
          >
            Quality Edible Seeds<br />
            <span className="text-forest-200">for a Healthy Life</span>
          </h1>

          <p
            className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-cream-100/90 sm:text-xl"
            style={{ animationDelay: '0.25s' }}
          >
            {BUSINESS.tagline}. Based in Nagercoil, Kanyakumari District, we supply
            carefully sourced, premium-grade seeds for healthy living.
          </p>

          <div
            className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '0.4s' }}
          >
            <a
              href="#products"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-forest-500 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-forest-900/30 transition-all hover:bg-forest-400 hover:shadow-2xl"
            >
              Explore Products
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/15 hover:border-white/50"
            >
              <Phone className="h-5 w-5" />
=======
import { ArrowRight, Phone, Sprout } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-20">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cream-100 via-cream-50 to-cream-50" />
      <div className="absolute -right-24 top-24 -z-10 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-cream-200/50 blur-3xl" />

      <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        {/* Text */}
        <div className="max-w-xl">
          <div className="reveal is-visible inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
            <Sprout className="h-3.5 w-3.5" />
            Premium Edible Seeds
          </div>

          <h1 className="mt-6 font-display text-4xl leading-[1.1] text-brand-950 sm:text-5xl lg:text-[3.4rem]">
            Nature's Goodness,
            <span className="block text-brand-600">Quality in Every Seed.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-brand-800/80">
            Discover quality edible seeds with Jairam Traders. Your trusted
            destination for carefully sourced edible seed products.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#products" className="btn-primary">
              Explore Our Products
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-outline">
              <Phone className="h-4 w-4" />
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
              Contact Us
            </a>
          </div>

<<<<<<< HEAD
          {/* Trust badges */}
          <div
            className="mt-12 flex animate-fade-up flex-wrap gap-x-8 gap-y-4"
            style={{ animationDelay: '0.55s' }}
          >
            {[
              { icon: Leaf, label: 'Naturally Sourced' },
              { icon: ShieldCheck, label: 'Quality Assured' },
              { icon: Sprout, label: 'Wide Variety of Seeds' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2.5">
                <item.icon className="h-5 w-5 text-forest-200" />
                <span className="text-sm font-medium text-cream-100/90">{item.label}</span>
=======
          {/* Trust strip */}
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {[
              { stat: '8+', label: 'Seed Varieties' },
              { stat: '100%', label: 'Naturally Sourced' },
              { stat: '2012', label: 'Serving Since' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="font-display text-3xl font-semibold text-brand-700">
                  {item.stat}
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-brand-800/60">
                  {item.label}
                </span>
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
              </div>
            ))}
          </div>
        </div>
<<<<<<< HEAD
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="#fdf9ef"
          />
        </svg>
=======

        {/* Image */}
        <div className="relative reveal is-visible">
          <div className="relative overflow-hidden rounded-[2rem] shadow-card">
            <img
              src="https://images.pexels.com/photos/1660046/pexels-photo-1660046.jpeg?auto=compress&cs=tinysrgb&h=900&w=900"
              alt="A bowl of mixed seeds, nuts and fresh fruits"
              className="h-[26rem] w-full object-cover sm:h-[32rem] lg:h-[36rem] animate-slow-zoom"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/30 to-transparent" />
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl bg-white/90 p-4 shadow-card backdrop-blur sm:-left-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-700 text-cream-50">
              <Sprout className="h-6 w-6" />
            </span>
            <div className="leading-tight">
              <p className="font-display text-base font-semibold text-brand-900">
                Carefully Graded
              </p>
              <p className="text-xs text-brand-800/70">
                Cleaned &amp; quality-checked
              </p>
            </div>
          </div>

          {/* Floating accent */}
          <div className="absolute -right-4 -top-4 hidden rounded-2xl bg-cream-200/80 px-5 py-3 text-center shadow-soft backdrop-blur sm:block">
            <p className="font-display text-xl font-semibold text-brand-800">Nagercoil</p>
            <p className="text-[0.65rem] uppercase tracking-widest text-brand-700/70">
              Tamil Nadu, India
            </p>
          </div>
        </div>
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
      </div>
    </section>
  );
}
