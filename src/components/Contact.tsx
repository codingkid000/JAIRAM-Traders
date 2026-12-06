
import { useState, type FormEvent, type ReactNode } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

import { BUSINESS } from '@/lib/business';
import { supabase } from '@/lib/supabase';

interface FormState {
  name: string;
  phone: string;
  email: string;
  product: string;
  message: string;
}

const EMPTY: FormState = {
  name: '',
  phone: '',
  email: '',
  product: '',
  message: '',
};

const MAPS_QUERY = encodeURIComponent(
  '7-361 A, NGO Colony, Kottar P.O, Nagercoil, Kanyakumari District, Tamil Nadu 629002'
);

const MAPS_EMBED = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

  function validate(): boolean {
    const e: Partial<FormState> = {};

    if (!form.name.trim()) {
      e.name = 'Please enter your name';
    }

    if (!form.phone.trim()) {
      e.phone = 'Please enter your phone number';
    } else if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone.trim())) {
      e.phone = 'Please enter a valid phone number';
    }

    if (!form.email.trim()) {
      e.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = 'Please enter a valid email';
    }

    if (!form.message.trim()) {
      e.message = 'Please enter a message';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function setField<K extends keyof FormState>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));

    if (errors[key]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!validate()) return;

    setStatus('loading');

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          product: form.product.trim() || null,
          message: form.message.trim(),
        });

      if (error) {
        console.error('Contact submission error:', error);
        setStatus('error');
        return;
      }

      setStatus('success');
      setForm(EMPTY);
      setErrors({});

      window.setTimeout(() => {
        setStatus('idle');
      }, 6000);
    } catch (error) {
      console.error('Contact submission error:', error);
      setStatus('error');
    }
  }

  const inputClass = (field: keyof FormState) =>
    `w-full rounded-xl border px-4 py-3 text-sm text-forest-800 placeholder:text-forest-400 transition-colors focus:outline-none focus:ring-2 focus:ring-forest-400 ${
      errors[field]
        ? 'border-red-300 bg-red-50/40'
        : 'border-forest-200 bg-white focus:border-forest-500'
    }`;

  return (
    <section id="contact" className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-4 py-1.5 text-sm font-semibold text-forest-700">
            <Mail className="h-4 w-4" />
            Contact Us
          </span>

          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-forest-800 sm:text-4xl">
            Get in touch with Jairam Agencies
          </h2>

          <p className="mt-4 text-base leading-relaxed text-forest-700/75 sm:text-lg">
            Have a question about our products or want to place an enquiry?
            Reach out — we're here to help.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">

          {/* Contact Information */}
          <div className="space-y-5">

            <InfoCard
              icon={MapPin}
              title="Our Address"
              lines={[BUSINESS.address]}
            >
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
              lines={[
                `Office: ${BUSINESS.officePhone}`,
                `Mobile: ${BUSINESS.mobile}`,
              ]}
            >
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={`tel:${BUSINESS.officePhoneRaw}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-forest-50 px-3 py-1.5 text-sm font-semibold text-forest-700 transition hover:bg-forest-100"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Office
                </a>

                <a
                  href={`tel:${BUSINESS.mobileRaw}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-forest-50 px-3 py-1.5 text-sm font-semibold text-forest-700 transition hover:bg-forest-100"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Mobile
                </a>
              </div>
            </InfoCard>

            <InfoCard
              icon={Mail}
              title="Email"
              lines={[BUSINESS.email]}
            >
              <a
                href={`mailto:${BUSINESS.email}`}
                className="mt-2 inline-block text-sm font-semibold text-forest-600 hover:text-forest-800 hover:underline"
              >
                Send us an email →
              </a>
            </InfoCard>

            <InfoCard
              icon={MessageCircle}
              title="WhatsApp"
              lines={[`+${BUSINESS.whatsapp}`]}
            >
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-600"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </InfoCard>

            {/* Google Map */}
            <div className="overflow-hidden rounded-2xl border border-forest-100 shadow-sm">
              <iframe
                title="Jairam Agencies location on Google Maps"
                src={MAPS_EMBED}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="rounded-3xl border border-forest-100 bg-white p-6 shadow-sm sm:p-8">

            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-600">
                <Send className="h-6 w-6 text-white" />
              </span>

              <div>
                <h3 className="font-display text-xl font-bold text-forest-800">
                  Send an Enquiry
                </h3>

                <p className="text-sm text-forest-600">
                  Fill in the form and we'll get back to you.
                </p>
              </div>
            </div>

            {/* Success Message */}
            {status === 'success' && (
              <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />

                <p className="text-sm font-medium text-green-800">
                  Thank you! Your enquiry has been submitted. We'll contact
                  you soon.
                </p>
              </div>
            )}

            {/* Error Message */}
            {status === 'error' && (
              <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />

                <p className="text-sm font-medium text-red-700">
                  Something went wrong. Please try again or contact us
                  directly by phone or WhatsApp.
                </p>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              noValidate
            >
              {/* Name */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-forest-700">
                  Name *
                </label>

                <input
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  className={inputClass('name')}
                  placeholder="Your full name"
                />

                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Phone and Email */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-forest-700">
                    Phone *
                  </label>

                  <input
                    value={form.phone}
                    onChange={(e) => setField('phone', e.target.value)}
                    className={inputClass('phone')}
                    placeholder="Your phone number"
                    type="tel"
                  />

                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-forest-700">
                    Email *
                  </label>

                  <input
                    value={form.email}
                    onChange={(e) => setField('email', e.target.value)}
                    className={inputClass('email')}
                    placeholder="you@example.com"
                    type="email"
                  />

                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Product */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-forest-700">
                  Product Interested In
                </label>

                <input
                  value={form.product}
                  onChange={(e) => setField('product', e.target.value)}
                  className={inputClass('product')}
                  placeholder="e.g. Sesame Seeds, Flax Seeds..."
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-forest-700">
                  Message *
                </label>

                <textarea
                  value={form.message}
                  onChange={(e) => setField('message', e.target.value)}
                  rows={4}
                  className={inputClass('message')}
                  placeholder="Tell us what you need..."
                />

                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest-600 px-6 py-3.5 text-base font-semibold text-white shadow-md shadow-forest-600/20 transition-all hover:bg-forest-700 hover:shadow-lg disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Submit Enquiry
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Reusable Contact Information Card */
function InfoCard({
  icon: Icon,
  title,
  lines,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  lines: string[];
  children?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-forest-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex gap-4">
        <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-forest-50">
          <Icon className="h-6 w-6 text-forest-600" />
        </span>

        <div className="flex-1">
          <h3 className="font-display text-base font-bold text-forest-800">
            {title}
          </h3>

          {lines.map((line) => (
            <p
              key={line}
              className="mt-1 text-sm leading-relaxed text-forest-700/75"
            >
              {line}
            </p>
          ))}

          {children}
        </div>
      </div>
    </div>
  );
}
