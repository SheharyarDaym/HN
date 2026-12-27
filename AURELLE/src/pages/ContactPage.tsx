import React, { useState } from 'react';
import { Check, MapPin, MessageCircle, Phone, Mail, Clock } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/catalog';
import { FadeReveal } from '../components/MotionPrimitives';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    interest: 'Bridal Consultation',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#fcfaf5] min-h-screen text-[#1c1a16]">
      {/* Header */}
      <section className="border-b border-[#ddd4c4] bg-[#f7f3eb]/70">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <FadeReveal className="max-w-3xl space-y-4">
            <p className="eyebrow">THE SHOWROOM &amp; ATELIER</p>
            <h1 className="font-serif text-[48px] sm:text-[62px] lg:text-[70px] leading-[1.02] text-[#1c1a16]">
              Book an appointment
            </h1>
            <p className="text-[15px] leading-[1.7] text-[#6f675a] max-w-2xl">
              Visit our flagship showroom in Suha Bazar, Rang Mahal, Lahore — privately, unhurried,
              and with complete transparency on gold weights and daily rates.
            </p>
          </FadeReveal>
        </div>
      </section>

      {/* Split Contact Layout (Exact Aurelle /contact Pattern) */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Left: Private Inquiry / Appointment Form */}
          <FadeReveal className="lg:col-span-7">
            <p className="eyebrow mb-3">PRIVATE CONSULTATION</p>
            <h2 className="font-serif text-[34px] sm:text-[40px] leading-[1.1] text-[#1c1a16] mb-8">
              Write to our showroom
            </h2>

            {submitted ? (
              <div className="p-8 border border-[#8e7142]/40 bg-[#f7f3eb] space-y-4">
                <div className="inline-flex items-center gap-2 text-[#8e7142] eyebrow">
                  <Check className="w-4 h-4" />
                  <span>INQUIRY RECEIVED</span>
                </div>
                <h3 className="font-serif text-[30px] text-[#1c1a16]">
                  Thank you, {form.name || 'valued guest'}.
                </h3>
                <p className="text-[14px] leading-[1.7] text-[#6f675a]">
                  Our Suha Bazar showroom team will reach out shortly. For immediate gold rates or
                  catalogue queries, you may also message us directly on WhatsApp.
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <a
                    href={getWhatsAppUrl(
                      `Assalam-o-Alaikum, I am ${form.name} inquiring about ${form.interest}. ${form.message}`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#1c1a16] px-6 py-3 text-[11px] tracking-[0.22em] uppercase text-[#fcfaf5] hover:bg-[#8e7142] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                    <span>CONTINUE ON WHATSAPP</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', phone: '', interest: 'Bridal Consultation', message: '' });
                    }}
                    className="link-editorial text-[#1c1a16] self-center"
                  >
                    SEND ANOTHER NOTE
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="eyebrow block mb-2">
                      FULL NAME
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full border-b border-[#ddd4c4] bg-transparent py-3 text-[15px] text-[#1c1a16] placeholder:text-[#9a917f] focus:border-[#1c1a16] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="eyebrow block mb-2">
                      PHONE / WHATSAPP
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="03XX-XXXXXXX"
                      className="w-full border-b border-[#ddd4c4] bg-transparent py-3 text-[15px] text-[#1c1a16] placeholder:text-[#9a917f] focus:border-[#1c1a16] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="interest" className="eyebrow block mb-2">
                    APPOINTMENT TYPE
                  </label>
                  <select
                    id="interest"
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full border-b border-[#ddd4c4] bg-transparent py-3 text-[15px] text-[#1c1a16] focus:border-[#1c1a16] focus:outline-none transition-colors"
                  >
                    <option>Bridal Consultation</option>
                    <option>21K Pure Gold Bangles &amp; Sets</option>
                    <option>Everyday Gold Chains &amp; Rings</option>
                    <option>Diamond Atelier Viewing</option>
                    <option>Wholesale / Trade Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="eyebrow block mb-2">
                    NOTES OR PIECE REFERENCES
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share preferred pieces, weights, or appointment timing..."
                    className="w-full border border-[#ddd4c4] bg-[#f7f3eb]/40 p-4 text-[15px] text-[#1c1a16] placeholder:text-[#9a917f] focus:border-[#1c1a16] focus:outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="px-9 py-4 bg-[#1c1a16] text-[#fcfaf5] text-[11px] tracking-[0.25em] uppercase hover:bg-[#8e7142] transition-colors"
                >
                  REQUEST APPOINTMENT
                </button>
              </form>
            )}
          </FadeReveal>

          {/* Right: Showroom Details Card (Exact Aurelle "THE ATELIER" Right Column) */}
          <FadeReveal delay={0.12} className="lg:col-span-5 space-y-8">
            <div className="border border-[#ddd4c4] bg-[#f7f3eb] p-8 sm:p-10 space-y-7">
              <div>
                <p className="eyebrow text-[#8e7142] mb-2">WHERE TO FIND US</p>
                <h3 className="font-serif text-[32px] text-[#1c1a16]">The Lahore Showroom</h3>
              </div>

              <div className="space-y-4 text-[14px] text-[#6f675a]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8e7142] mt-1 shrink-0" strokeWidth={1.5} />
                  <span>{BRAND.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#8e7142] shrink-0" strokeWidth={1.5} />
                  <a href={BRAND.phoneHref} className="hover:text-[#1c1a16] transition-colors">
                    Showroom: {BRAND.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#8e7142] shrink-0" strokeWidth={1.5} />
                  <a
                    href={getWhatsAppUrl('Assalam-o-Alaikum Haroon Nadeem Jewellers!')}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#1c1a16] transition-colors"
                  >
                    WhatsApp: {BRAND.whatsapp}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#8e7142] shrink-0" strokeWidth={1.5} />
                  <a href={`mailto:${BRAND.email}`} className="hover:text-[#1c1a16] transition-colors">
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-[#ddd4c4] space-y-3">
                <div className="flex items-center gap-2 eyebrow-dark">
                  <Clock className="w-3.5 h-3.5 text-[#8e7142]" strokeWidth={1.5} />
                  <span>SHOWROOM HOURS</span>
                </div>
                <div className="space-y-2 text-[14px]">
                  {BRAND.hours.map((h) => (
                    <div key={h.day} className="flex items-center justify-between">
                      <span className="text-[#6f675a]">{h.day}</span>
                      <span className="text-[#1c1a16]">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Embedded Google Map of Suha Bazar, Rang Mahal, Lahore */}
            <div className="aspect-[16/11] w-full overflow-hidden border border-[#ddd4c4] bg-[#efe8dc]">
              <iframe
                title="Haroon Nadeem Jewellers Location Map"
                src={BRAND.mapEmbedUrl}
                className="h-full w-full grayscale-[30%] contrast-[95%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeReveal>
        </div>
      </section>
    </div>
  );
};
