<<<<<<< HEAD
import { useState } from 'react';
=======
import { useState, type FormEvent } from 'react';
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Send,
<<<<<<< HEAD
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { BUSINESS } from '@/lib/business';
import { supabase } from '@/lib/supabase';

const MAPS_QUERY = encodeURIComponent(
  '7-361 A, NGO Colony, Kottar P.O, Nagercoil, Kanyakumari District, Tamil Nadu 629002'
);
const MAPS_EMBED = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
=======
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { business, products } from '@/data/products';

const mapSrc =
  'https://www.google.com/maps?q=' +
  encodeURIComponent('NGO Colony, Kottar, Nagercoil, Kanyakumari, Tamil Nadu 629002') +
  '&output=embed';

const contactCards = [
  {
    icon: MapPin,
    label: 'Address',
    value: business.address,
    href: `https://www.google.com/maps?q=${encodeURIComponent(business.address)}`,
  },
  {
    icon: Building2,
    label: 'Office',
    value: business.office,
    href: `tel:${business.office.replace(/\s/g, '')}`,
  },
  {
    icon: Phone,
    label: 'Mobile',
    value: business.mobile,
    href: `tel:${business.mobile.replace(/\s/g, '')}`,
  },
  {
    icon: Mail,
    label: 'Email',
    value: business.email,
    href: `mailto:${business.email}`,
  },
];
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1

interface FormState {
  name: string;
  phone: string;
  email: string;
  product: string;
  message: string;
}

<<<<<<< HEAD
const EMPTY: FormState = { name: '', phone: '', email: '', product: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
=======
const initialForm: FormState = {
  name: '',
  phone: '',
  email: '',
  product: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [sent, setSent] = useState(false);
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1

  function validate(): boolean {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.phone.trim()) e.phone = 'Please enter your phone number';
<<<<<<< HEAD
    else if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone.trim())) e.phone = 'Please enter a valid phone number';
    if (!form.email.trim()) e.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Please enter a valid email';
=======
    else if (!/^[+\d\s()-]{7,}$/.test(form.phone.trim()))
      e.phone = 'Please enter a valid phone number';
    if (!form.email.trim()) e.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = 'Please enter a valid email address';
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
    if (!form.message.trim()) e.message = 'Please enter a message';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

<<<<<<< HEAD
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    const { error } = await supabase.from('contact_submissions').insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      product: form.product.trim() || null,
      message: form.message.trim(),
    });
    if (error) {
      setStatus('error');
    } else {
      setStatus('success');
      setForm(EMPTY);
      setTimeout(() => setStatus('idle'), 6000);
    }
  }

  function setField<K extends keyof FormState>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  const inputClass = (field: keyof FormState) =>
    `w-full rounded-xl border px-4 py-3 text-sm text-forest-800 placeholder:text-forest-400 transition-colors focus:outline-none focus:ring-2 focus:ring-forest-400 ${
      errors[field] ? 'border-red-300 bg-red-50/40' : 'border-forest-200 bg-white focus:border-forest-500'
    }`;

  return (
    <section id="contact" className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-4 py-1.5 text-sm font-semibold text-forest-700">
            <Mail className="h-4 w-4" />
            Contact Us
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-forest-800 sm:text-4xl">
            Get in touch with Jairam agencies
          </h2>
          <p className="mt-4 text-base leading-relaxed text-forest-700/75 sm:text-lg">
            Have a question about our products or want to place an enquiry?
            Reach out — we're here to help.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Contact info */}
          <div className="space-y-5">
            <InfoCard icon={MapPin} title="Our Address" lines={[BUSINESS.address]}>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-forest-600 hover:text-forest-800 hover:underline"
              >
              View on Google Maps →
              </a>
            </InfoCard>

            <InfoCard
              icon={Phone}
              title="Phone"
              lines={[`Office: ${BUSINESS.officePhone}`, `Mobile: ${BUSINESS.mobile}`]}
            >
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={`tel:${BUSINESS.officePhoneRaw}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-forest-50 px-3 py-1.5 text-sm font-semibold text-forest-700 transition hover:bg-forest-100"
                >
                  <Phone className="h-3.5 w-3.5" /> Call Office
                </a>
                <a
                  href={`tel:${BUSINESS.mobileRaw}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-forest-50 px-3 py-1.5 text-sm font-semibold text-forest-700 transition hover:bg-forest-100"
                >
                  <Phone className="h-3.5 w-3.5" /> Call Mobile
                </a>
              </div>
            </InfoCard>

            <InfoCard icon={Mail} title="Email" lines={[BUSINESS.email]}>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="mt-2 inline-block text-sm font-semibold text-forest-600 hover:text-forest-800 hover:underline"
              >
                Send us an email →
              </a>
            </InfoCard>

            <InfoCard icon={MessageCircle} title="WhatsApp" lines={[`+${BUSINESS.whatsapp}`]}>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-600"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </InfoCard>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-forest-100 shadow-sm">
              <iframe
                title="Jairam agencies location on Google Maps"
                src={MAPS_EMBED}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-forest-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-600">
                <Send className="h-6 w-6 text-white" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-forest-800">Send an Enquiry</h3>
                <p className="text-sm text-forest-600">Fill in the form and we'll get back to you.</p>
              </div>
            </div>

            {status === 'success' && (
              <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                <p className="text-sm font-medium text-green-800">
                  Thank you! Your enquiry has been submitted. We'll contact you soon.
                </p>
              </div>
            )}
            {status === 'error' && (
              <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                <p className="text-sm font-medium text-red-700">
                  Something went wrong. Please try again or contact us directly by phone or WhatsApp.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-forest-700">Name *</label>
                <input
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  className={inputClass('name')}
                  placeholder="Your full name"
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-forest-700">Phone *</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setField('phone', e.target.value)}
                    className={inputClass('phone')}
                    placeholder="Your phone number"
                    type="tel"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-forest-700">Email *</label>
                  <input
                    value={form.email}
                    onChange={(e) => setField('email', e.target.value)}
                    className={inputClass('email')}
                    placeholder="you@example.com"
                    type="email"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-forest-700">Product Interested In</label>
                <input
                  value={form.product}
                  onChange={(e) => setField('product', e.target.value)}
                  className={inputClass('product')}
                  placeholder="e.g. Sesame Seeds, Flax Seeds…"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-forest-700">Message *</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setField('message', e.target.value)}
                  rows={4}
                  className={inputClass('message')}
                  placeholder="Tell us what you need…"
                />
                {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest-600 px-6 py-3.5 text-base font-semibold text-white shadow-md shadow-forest-600/20 transition-all hover:bg-forest-700 hover:shadow-lg disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" /> Submit Enquiry
                  </>
                )}
              </button>
            </form>
=======
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const subject = `Enquiry: ${form.product || 'General'} — from ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Product: ${form.product || 'General enquiry'}`,
      '',
      'Message:',
      form.message,
    ].join('\n');

    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm(initialForm);
    setTimeout(() => setSent(false), 6000);
  }

  const whatsappText = `Hello Jairam Traders, I'd like to enquire about your edible seeds.`;
  const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <section id="contact" className="bg-gradient-to-b from-cream-50 to-cream-100 py-20 lg:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="reveal section-eyebrow justify-center">
            <MessageCircle className="h-4 w-4" />
            Get in Touch
          </span>
          <h2 className="reveal mt-4 section-title">Contact Jairam Traders</h2>
          <p className="reveal mt-4 text-base leading-relaxed text-brand-800/75">
            We'd love to hear from you. Reach out for product enquiries, bulk
            orders or any questions — we respond promptly.
          </p>
        </div>

        {/* Contact info cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="reveal group flex flex-col items-start rounded-2xl bg-white p-6 shadow-soft transition-all duration-400 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition-colors duration-300 group-hover:bg-brand-700 group-hover:text-cream-50">
                <c.icon className="h-6 w-6" strokeWidth={1.9} />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-600">
                {c.label}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-brand-800/85">
                {c.value}
              </p>
            </a>
          ))}
        </div>

        {/* Form + Map */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <div className="reveal rounded-2xl bg-white p-7 shadow-card sm:p-9">
            <h3 className="font-display text-xl font-semibold text-brand-950">
              Send us an enquiry
            </h3>
            <p className="mt-1.5 text-sm text-brand-800/70">
              Fill in the form and we'll get back to you shortly.
            </p>

            {sent && (
              <div className="mt-5 flex items-center gap-3 rounded-xl bg-brand-100 px-4 py-3.5 text-sm font-medium text-brand-800">
                <CheckCircle2 className="h-5 w-5 text-brand-600" />
                Your email is ready to send. Thank you for reaching out!
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  error={errors.name}
                  placeholder="Your full name"
                />
                <Field
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  placeholder="+91 ..."
                />
              </div>
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="you@example.com"
              />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-brand-800">
                  Product
                </label>
                <select
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-brand-200 bg-cream-50/50 px-4 py-3 text-sm text-brand-900 outline-none transition-colors focus:border-brand-600 focus:bg-white"
                >
                  <option value="">Select a product (optional)</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                  <option value="Other">Other / General enquiry</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-brand-800">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us what you need..."
                  className={`w-full resize-none rounded-xl border bg-cream-50/50 px-4 py-3 text-sm text-brand-900 outline-none transition-colors focus:bg-white ${
                    errors.message
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-brand-200 focus:border-brand-600'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                )}
              </div>

              <button type="submit" className="btn-primary w-full">
                <Send className="h-4 w-4" />
                Send Enquiry
              </button>
            </form>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-4 w-full"
            >
              <MessageCircle className="h-5 w-5" />
              Enquire on WhatsApp
            </a>
          </div>

          {/* Map */}
          <div className="reveal flex flex-col overflow-hidden rounded-2xl shadow-card">
            <iframe
              title="Jairam Traders location map"
              src={mapSrc}
              className="h-full min-h-[24rem] w-full flex-1 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
          </div>
        </div>
      </div>
    </section>
  );
}

<<<<<<< HEAD
function InfoCard({
  icon: Icon,
  title,
  lines,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  lines: string[];
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-forest-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex gap-4">
        <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-forest-50">
          <Icon className="h-6 w-6 text-forest-600" />
        </span>
        <div className="flex-1">
          <h3 className="font-display text-base font-bold text-forest-800">{title}</h3>
          {lines.map((line) => (
            <p key={line} className="mt-1 text-sm leading-relaxed text-forest-700/75">
              {line}
            </p>
          ))}
          {children}
        </div>
      </div>
=======
interface FieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}

function Field({ label, name, value, onChange, error, type = 'text', placeholder }: FieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-brand-800">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-cream-50/50 px-4 py-3 text-sm text-brand-900 outline-none transition-colors focus:bg-white ${
          error ? 'border-red-400 focus:border-red-500' : 'border-brand-200 focus:border-brand-600'
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
    </div>
  );
}
