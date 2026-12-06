
import {
  ArrowRight,
  Phone,
  Sprout,
  Leaf,
  ShieldCheck,
} from 'lucide-react';

import { BUSINESS } from '@/lib/business';

const HERO_IMG =
  'https://images.pexels.com/photos/15182672/pexels-photo-15182672.jpeg?auto=compress&cs=tinysrgb&w=1600';

const HERO_IMG_SMALL =
  'https://images.pexels.com/photos/15182672/pexels-photo-15182672.jpeg?auto=compress&cs=tinysrgb&w=800';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background Image */}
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

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <div className="max-w-3xl">

          {/* Badge */}
          <div className="mb-6 inline-flex animate-fade-in items-center gap-2 rounded-full border border-cream-100/20 bg-white/10 px-4 py-2 backdrop-blur-md">
            <Sprout className="h-4 w-4 text-forest-200" />

            <span className="text-sm font-medium text-cream-100">
              Trusted Edible Seeds Supplier in Tamil Nadu
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="animate-fade-up font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ animationDelay: '0.1s' }}
          >
            Quality Edible Seeds
            <br />
            <span className="text-forest-200">
              for a Healthy Life
            </span>
          </h1>

          {/* Description */}
          <p
            className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-cream-100/90 sm:text-xl"
            style={{ animationDelay: '0.25s' }}
          >
            {BUSINESS.tagline}. Based in Nagercoil, Kanyakumari District,
            we supply carefully sourced, premium-grade seeds for healthy living.
          </p>

          {/* Action Buttons */}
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
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition-all hover:border-white/50 hover:bg-white/15"
            >
              <Phone className="h-5 w-5" />
              Contact Us
            </a>
          </div>

          {/* Trust Badges */}
          <div
            className="mt-12 flex animate-fade-up flex-wrap gap-x-8 gap-y-4"
            style={{ animationDelay: '0.55s' }}
          >
            {[
              { icon: Leaf, label: 'Naturally Sourced' },
              { icon: ShieldCheck, label: 'Quality Assured' },
              { icon: Sprout, label: 'Wide Variety of Seeds' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2.5"
              >
                <item.icon className="h-5 w-5 text-forest-200" />

                <span className="text-sm font-medium text-cream-100/90">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 80"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="#fdf9ef"
          />
        </svg>
      </div>

    </section>
  );
}
