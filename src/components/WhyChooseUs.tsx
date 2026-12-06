
import {
  Award,
  Smile,
  Truck,
  Tag,
  Headphones,
  Sprout,
} from 'lucide-react';

import { useReveal } from '@/hooks/useReveal';

const REASONS = [
  {
    icon: Award,
    title: 'Quality-Focused Products',
    text: 'Every batch of seeds is carefully selected and sorted to meet consistent quality standards before it reaches you.',
  },
  {
    icon: Smile,
    title: 'Customer Satisfaction',
    text: 'We prioritise honest service and fair dealing, building trust with every customer we serve.',
  },
  {
    icon: Truck,
    title: 'Reliable Business Service',
    text: 'A dependable supply chain and consistent availability so you get what you need, when you need it.',
  },
  {
    icon: Tag,
    title: 'Competitive Pricing',
    text: 'Fair, transparent pricing across our product range — quality seeds without overpaying.',
  },
  {
    icon: Headphones,
    title: 'Professional Customer Support',
    text: 'Reach us easily by phone, WhatsApp, or email. We respond promptly to your enquiries.',
  },
  {
    icon: Sprout,
    title: 'Wide Product Variety',
    text: 'Nine-plus seed varieties in one place, from sesame and flax to chia and groundnuts.',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-forest-800 py-20 sm:py-28"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-forest-700/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-forest-600/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-forest-100 ring-1 ring-white/15">
            <Award className="h-4 w-4" />
            Why Choose Us
          </span>

          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Reasons customers trust Jairam Agencies
          </h2>

          <p className="mt-4 text-base leading-relaxed text-cream-100/70 sm:text-lg">
            We focus on what matters most — quality products, dependable
            service, and a fair, straightforward approach to business.
          </p>
        </div>

        {/* Benefits */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, index) => (
            <ReasonCard
              key={reason.title}
              {...reason}
              delay={index * 0.08}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function ReasonCard({
  icon: Icon,
  title,
  text,
  delay,
}: {
  icon: typeof Award;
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
      } group rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-forest-600 transition-colors group-hover:bg-forest-500">
        <Icon className="h-7 w-7 text-white" strokeWidth={2} />
      </div>

      <h3 className="font-display text-xl font-bold text-white">
        {title}
      </h3>

      <p className="mt-3 text-base leading-relaxed text-cream-100/70">
        {text}
      </p>
    </div>
  );
}
