<<<<<<< HEAD
import { Award, Smile, Truck, Tag, Headphones, Sprout } from 'lucide-react';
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
=======
import { Award, HeartHandshake, Truck, Briefcase } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Quality-Focused Products',
    desc: 'Every batch is cleaned and graded so customers receive consistent, dependable quality.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    desc: 'We value long-term relationships and take pride in attentive, personal service.',
  },
  {
    icon: Truck,
    title: 'Reliable Service',
    desc: 'Timely communication and dependable supply for both retail and bulk requirements.',
  },
  {
    icon: Briefcase,
    title: 'Professional Approach',
    desc: 'Years of trading experience backed by honest, straightforward business practices.',
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
  },
];

export default function WhyChooseUs() {
  return (
<<<<<<< HEAD
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-forest-800 py-20 sm:py-28"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-forest-700/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-forest-600/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-forest-100 ring-1 ring-white/15">
            <Award className="h-4 w-4" />
            Why Choose Us
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Reasons customers trust Jairam agencies
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream-100/70 sm:text-lg">
            We focus on what matters most — quality products, dependable
            service, and a fair, straightforward approach to business.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, i) => (
            <ReasonCard key={reason.title} {...reason} delay={i * 0.08} />
=======
    <section id="why" className="py-20 lg:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="reveal section-eyebrow justify-center">
            Why Choose Us
          </span>
          <h2 className="reveal mt-4 section-title">
            A Trusted Name in Edible Seeds
          </h2>
          <p className="reveal mt-4 text-base leading-relaxed text-brand-800/75">
            What sets Jairam Traders apart is a consistent commitment to quality
            and genuine customer care.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="reveal group relative overflow-hidden rounded-2xl border border-brand-100 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-card"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-700 text-cream-50 shadow-soft transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <f.icon className="h-7 w-7" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-brand-950">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-800/75">
                  {f.desc}
                </p>
              </div>
            </div>
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
          ))}
        </div>
      </div>
    </section>
  );
}
<<<<<<< HEAD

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
      className={`reveal ${visible ? 'visible' : ''} group rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-forest-600 transition-colors group-hover:bg-forest-500">
        <Icon className="h-7 w-7 text-white" strokeWidth={2} />
      </div>
      <h3 className="font-display text-xl font-bold text-white">{title}</h3>
      <p className="mt-3 text-base leading-relaxed text-cream-100/70">{text}</p>
    </div>
  );
}
=======
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
