import React, { useState } from 'react';
import { Check, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppLink, HNJ_BRAND } from '../data/hnjData';
import { Reveal } from '../components/Reveal';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-white text-[#181514]">
      {/* Dark Inner Hero */}
      <section className="relative overflow-hidden bg-[#0c0c0c] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <img
          src="/images/editorial/heritage-banner.png"
          alt="Haroon Nadeem Jewellers showroom"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c]/78 via-[#0c0c0c]/62 to-[#0c0c0c]" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 text-center space-y-4">
          <p className="label-kicker text-[#c5a880]">{HNJ_BRAND.whereToFindUs.toUpperCase()}</p>
          <h1 className="heading-hero text-[44px] sm:text-[62px] lg:text-[72px] text-white">
            Contact Haroon Nadeem Jewellers
          </h1>
          <p className="mx-auto max-w-2xl text-[15px] sm:text-[16px] text-[#d6d3d1]/85">
            {HNJ_BRAND.itemInquiryCopy}
          </p>
        </div>
      </section>

      {/* Split Contact Grid */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Showroom Details (Verbatim) */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="label-kicker text-[#c5a880]">LAHORE FLAGSHIP</p>
              <h2 className="heading-section text-[42px] sm:text-[50px] text-[#181514]">
                {HNJ_BRAND.whereToFindUs}
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#474744]">
                Visit our showroom in Suha Bazar, Rang Mahal, Lahore for live pure gold rates,
                bridal consultations, retail collections, and wholesale trade inquiries.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-[#d6d3d1]">
              <div className="flex items-start gap-4">
                <MapPin className="w-4 h-4 text-[#c5a880] mt-1 shrink-0" />
                <div>
                  <p className="label-kicker text-[#8a847c]">SHOWROOM ADDRESS</p>
                  <p className="mt-1 text-[15px] font-medium text-[#181514]">
                    {HNJ_BRAND.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-4 h-4 text-[#c5a880] mt-1 shrink-0" />
                <div>
                  <p className="label-kicker text-[#8a847c]">CALL &amp; WHATSAPP</p>
                  <p className="mt-1 text-[15px] font-medium text-[#181514]">
                    <a href={HNJ_BRAND.phoneHref} className="hover:text-[#c5a880] transition-colors">
                      Call: {HNJ_BRAND.phone}
                    </a>
                  </p>
                  <p className="text-[14px] text-[#474744]">
                    <a
                      href={buildWhatsAppLink('Assalam-o-Alaikum Haroon Nadeem Jewellers!')}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#181514] underline"
                    >
                      WhatsApp: {HNJ_BRAND.whatsapp}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-4 h-4 text-[#c5a880] mt-1 shrink-0" />
                <div>
                  <p className="label-kicker text-[#8a847c]">EMAIL</p>
                  <a
                    href={`mailto:${HNJ_BRAND.email}`}
                    className="mt-1 block text-[15px] font-medium text-[#181514] hover:text-[#c5a880] transition-colors"
                  >
                    {HNJ_BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-4 h-4 text-[#c5a880] mt-1 shrink-0" />
                <div>
                  <p className="label-kicker text-[#8a847c]">SHOWROOM TIMINGS</p>
                  <div className="mt-1.5 space-y-1 text-[14px] text-[#474744]">
                    {HNJ_BRAND.hours.map((h) => (
                      <p key={h.day}>
                        <span className="text-[#181514] font-medium">{h.day}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* All 6 Real Social Links */}
              <div className="pt-4 border-t border-[#d6d3d1]">
                <p className="label-kicker text-[#8a847c] mb-3">FOLLOW US</p>
                <div className="flex flex-wrap gap-2">
                  {HNJ_BRAND.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-[#d6d3d1] bg-[#f5f3f0] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#181514] hover:bg-[#181514] hover:text-white transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl bg-[#f5f3f0] border border-[#d6d3d1]/80 p-8 sm:p-10">
              <h3 className="font-serif text-[32px] text-[#181514]">Send Us a Message</h3>
              <p className="mt-1.5 text-[14px] text-[#777774]">
                Share your inquiry or preferred jewellery category and our team will respond
                promptly.
              </p>

              {sent ? (
                <div className="mt-8 rounded-2xl bg-white border border-[#d6d3d1] p-7 space-y-4">
                  <div className="inline-flex items-center gap-2 text-[#c5a880] label-kicker">
                    <Check className="w-4 h-4" />
                    <span>INQUIRY RECEIVED</span>
                  </div>
                  <h4 className="font-serif text-[28px] text-[#181514]">
                    Thank you, {form.name || 'valued guest'}.
                  </h4>
                  <p className="text-[14px] text-[#474744] leading-relaxed">
                    Our showroom team will reach out shortly. For immediate pricing and new
                    variety, continue directly on WhatsApp.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={buildWhatsAppLink(
                        `Assalam-o-Alaikum Haroon Nadeem Jewellers,\nName: ${form.name}\nSubject: ${form.subject}\n${form.message}`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-dark"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setForm({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="text-[12px] uppercase tracking-[0.14em] text-[#474744] underline"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="hnj-name" className="label-kicker text-[#8a847c] block mb-2">
                        FULL NAME
                      </label>
                      <input
                        id="hnj-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-[#d6d3d1] bg-white px-4 py-3 text-[14px] text-[#181514] placeholder:text-[#8a847c] focus:border-[#181514] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="hnj-email" className="label-kicker text-[#8a847c] block mb-2">
                        PHONE / WHATSAPP / EMAIL
                      </label>
                      <input
                        id="hnj-email"
                        type="text"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="03XX-XXXXXXX or email"
                        className="w-full rounded-xl border border-[#d6d3d1] bg-white px-4 py-3 text-[14px] text-[#181514] placeholder:text-[#8a847c] focus:border-[#181514] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="hnj-subject" className="label-kicker text-[#8a847c] block mb-2">
                      INQUIRY TOPIC
                    </label>
                    <input
                      id="hnj-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Bangles, Bridal Necklaces, Diamonds, Wholesale..."
                      className="w-full rounded-xl border border-[#d6d3d1] bg-white px-4 py-3 text-[14px] text-[#181514] placeholder:text-[#8a847c] focus:border-[#181514] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="hnj-msg" className="label-kicker text-[#8a847c] block mb-2">
                      MESSAGE
                    </label>
                    <textarea
                      id="hnj-msg"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share details of the piece or consultation you are looking for..."
                      className="w-full rounded-xl border border-[#d6d3d1] bg-white px-4 py-3 text-[14px] text-[#181514] placeholder:text-[#8a847c] focus:border-[#181514] focus:outline-none"
                    />
                  </div>

                  <button type="submit" className="pill-dark w-full sm:w-auto !px-9 !py-4">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Flagship Map Section */}
      <section className="bg-[#f5f3f0] border-t border-[#d6d3d1]/70 py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl overflow-hidden bg-white border border-[#d6d3d1]">
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="label-kicker text-[#c5a880]">SUHA BAZAR · LAHORE</p>
                <h3 className="font-serif text-[34px] leading-tight text-[#181514]">
                  Visit Our Showroom
                </h3>
                <p className="text-[14px] leading-relaxed text-[#474744]">{HNJ_BRAND.location}</p>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-[#d6d3d1]">
                <a href={HNJ_BRAND.phoneHref} className="pill-dark !py-3 !px-6">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{HNJ_BRAND.phone}</span>
                </a>
                <a
                  href={buildWhatsAppLink('Assalam-o-Alaikum, I would like to visit Haroon Nadeem Jewellers.')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#181514] px-6 py-3 text-[12px] font-medium tracking-[0.1em] uppercase text-[#181514] hover:bg-[#f5f3f0] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[340px]">
              <iframe
                title="Haroon Nadeem Jewellers Suha Bazar Lahore Map"
                src={HNJ_BRAND.mapEmbedUrl}
                className="h-full w-full min-h-[340px] grayscale-[20%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
