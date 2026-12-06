
import {
  CheckCircle2,
  Sprout,
  Eye,
  Handshake,
} from 'lucide-react';

import { useReveal } from '@/hooks/useReveal';

const ABOUT_IMG =
  'https://images.pexels.com/photos/7782861/pexels-photo-7782861.jpeg?auto=compress&cs=tinysrgb&w=800';

const VALUES = [
  {
    icon: Sprout,
    title: 'Quality First',
    text: 'We source and supply seeds that meet consistent quality standards, carefully sorted and cleaned before they reach our customers.',
  },
  {
    icon: Handshake,
    title: 'Customer Satisfaction',
    text: 'Building lasting relationships with our customers through honest service, fair dealing, and reliable supply.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To be a trusted name in the edible seeds industry, making quality seeds accessible for healthier living.',
  },
];

const POINTS = [
  'Carefully sourced and sorted edible seeds',
  'Wide range of seed varieties in one place',
  'Reliable service for individuals and businesses',
  'Personalised customer attention',
];

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="relative bg-cream-100 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div
          ref={ref}
          className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
            visible ? 'visible' : ''
          } reveal`}
        >

          {/* Image */}
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-2xl bg-forest-200/60" />

            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl bg-earth-200/60" />

            <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-forest-900/15">
              <img
                src={ABOUT_IMG}
                alt="Hands holding seeds, symbolizing growth and agriculture"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Floating Statistics */}
            <div className="absolute -bottom-6 left-1/2 z-10 w-[88%] -translate-x-1/2 rounded-2xl bg-white p-5 shadow-xl shadow-forest-900/10">
              <p className="font-display text-3xl font-extrabold text-forest-700">
                9+
              </p>

              <p className="text-sm font-medium text-forest-600">
                Varieties of edible seeds available
              </p>
            </div>
          </div>

          {/* About Text */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-4 py-1.5 text-sm font-semibold text-forest-700">
              <Sprout className="h-4 w-4" />
              About Jairam Agencies
            </span>

            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-forest-800 sm:text-4xl">
              Supplying quality edible seeds you can trust
            </h2>

            <p className="mt-5 text-base leading-relaxed text-forest-700/80 sm:text-lg">
              Jairam Agencies is a Nagercoil-based business specializing in
              edible seeds. We are committed to providing our customers with
              a wide variety of quality seeds — from sesame and sunflower to
              flax, chia, and groundnuts — sourced with care and handled
              with attention to quality.
            </p>

            <p className="mt-4 text-base leading-relaxed text-forest-700/80 sm:text-lg">
              Located in Kanyakumari District, Tamil Nadu, we serve customers
              who value natural, wholesome foods. Our focus is on reliable
              service, fair pricing, and a product range that supports a
              healthy lifestyle.
            </p>

            {/* Key Points */}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {POINTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-forest-500" />

                  <span className="text-base text-forest-700/90">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Company Values */}
        <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((value, index) => (
            <ValueCard
              key={value.title}
              {...value}
              delay={index * 0.1}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function ValueCard({
  icon: Icon,
  title,
  text,
  delay,
}: {
  icon: typeof Sprout;
  title: string;
  text: string;
  delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${
        visible ? 'visible' : ''
      } group rounded-2xl border border-forest-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest-900/10`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-forest-50 transition-colors group-hover:bg-forest-600">
        <Icon
          className="h-7 w-7 text-forest-600 transition-colors group-hover:text-white"
          strokeWidth={2}
        />
      </div>

      <h3 className="font-display text-xl font-bold text-forest-800">
        {title}
      </h3>

      <p className="mt-3 text-base leading-relaxed text-forest-700/75">
        {text}
      </p>
    </div>
  );
}
