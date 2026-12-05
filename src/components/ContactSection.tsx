import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

function InstagramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#A47B49" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Hassan');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: city.trim() || 'Hassan, Karnataka',
          area: 'Direct Studio Contact',
          property_type: 'Studio Enquiry',
          property_size: 'Custom',
          spaces: 'Consultation',
          style: 'Bespoke',
          budget: 'Not decided',
          notes: message.trim(),
          source: 'contact_form',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to send message.');
        return;
      }
      setSent(true);
      setName('');
      setPhone('');
      setEmail('');
      setCity('Hassan');
      setMessage('');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-t border-[#25231F]/10 bg-[#F5F0E6] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Official Geetha Ventures Details & Hassan Map */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47B49]">
              Contact Geetha Ventures
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#25231F] sm:text-5xl">
              Your Vision. Our Expertise.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#8A8379]">
              Let&apos;s discuss your next interior or construction project.
            </p>

            <div className="mt-7 border border-[#25231F]/12 bg-[#EDE5D7] p-6">
              <p className="font-serif-editorial text-2xl text-[#25231F]">GEETHA VENTURES</p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#A47B49]">
                Interior Design and Construction
              </p>
              <div className="mt-4 border-t border-[#25231F]/10 pt-4 text-xs text-[#25231F]">
                <p className="font-medium">Representative: Er. Harshith Kumar</p>
                <p className="text-[#8A8379]">Qualification: B.Tech in Civil Engineering</p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm">
              <a
                href="tel:+918217584642"
                className="flex items-center gap-3.5 text-[#25231F] hover:text-[#A47B49]"
              >
                <Phone size={17} className="text-[#A47B49]" />
                <span>82175 84642</span>
              </a>
              <a
                href="https://wa.me/918217584642"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 text-[#25231F] hover:text-[#A47B49]"
              >
                <MessageCircle size={17} className="text-[#A47B49]" />
                <span>WhatsApp: +91 82175 84642</span>
              </a>
              <a
                href="mailto:geethaventures11@gmail.com"
                className="flex items-center gap-3.5 text-[#25231F] hover:text-[#A47B49]"
              >
                <Mail size={17} className="text-[#A47B49]" />
                <span>geethaventures11@gmail.com</span>
              </a>
              <a
                href="https://www.instagram.com/geetha_ventures/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 text-[#25231F] hover:text-[#A47B49]"
              >
                <InstagramIcon />
                <span>@geetha_ventures</span>
              </a>
              <div className="flex items-start gap-3.5 text-[#8A8379]">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#A47B49]" />
                <span>Hassan, Karnataka, India</span>
              </div>
            </div>

            {/* Functional Action Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <a
                href="tel:+918217584642"
                className="border border-[#25231F] bg-[#25231F] py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F0E6] hover:bg-[#A47B49] hover:border-[#A47B49]"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/918217584642"
                target="_blank"
                rel="noreferrer"
                className="border border-[#25231F]/25 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#25231F] hover:border-[#25231F]"
              >
                WhatsApp
              </a>
              <a
                href="mailto:geethaventures11@gmail.com"
                className="border border-[#25231F]/25 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#25231F] hover:border-[#25231F]"
              >
                Email
              </a>
              <a
                href="https://www.instagram.com/geetha_ventures/"
                target="_blank"
                rel="noreferrer"
                className="border border-[#25231F]/25 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#25231F] hover:border-[#25231F]"
              >
                Instagram
              </a>
            </div>

            <div className="mt-7 overflow-hidden border border-[#25231F]/15">
              <iframe
                title="Geetha Ventures — Hassan, Karnataka"
                src="https://maps.google.com/maps?q=Hassan%20Karnataka%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-52 w-full grayscale contrast-90"
                loading="lazy"
              />
            </div>
          </div>

          {/* Direct Consultation Form */}
          <div className="border border-[#25231F]/12 bg-[#EDE5D7] p-7 sm:p-10 lg:col-span-7">
            <h3 className="font-serif-editorial text-3xl text-[#25231F]">
              Book a Consultation
            </h3>
            <p className="mt-2 text-xs text-[#8A8379]">
              Share your project requirements and Er. Harshith Kumar&apos;s team will connect with you shortly.
            </p>

            {sent ? (
              <div className="mt-8 border border-[#A47B49]/35 bg-[#F5F0E6] p-8 text-center">
                <CheckCircle2 size={36} className="mx-auto text-[#A47B49]" />
                <h4 className="mt-3 font-serif-editorial text-2xl text-[#25231F]">
                  Enquiry Received
                </h4>
                <p className="mt-2 text-xs text-[#8A8379]">
                  Thank you for contacting Geetha Ventures. We will reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 border border-[#25231F] px-5 py-2 text-xs uppercase tracking-[0.14em] text-[#25231F] cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#8A8379]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="mt-2 w-full border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm text-[#25231F] outline-none focus:border-[#25231F]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#8A8379]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="mt-2 w-full border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm text-[#25231F] outline-none focus:border-[#25231F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#8A8379]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="mt-2 w-full border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm text-[#25231F] outline-none focus:border-[#25231F]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#8A8379]">
                      Location
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Hassan, Karnataka"
                      className="mt-2 w-full border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm text-[#25231F] outline-none focus:border-[#25231F]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#8A8379]">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your home interior, modular kitchen, or construction project..."
                    className="mt-2 w-full border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm text-[#25231F] outline-none focus:border-[#25231F]"
                  />
                </div>

                {error && <p className="text-xs font-medium text-red-700">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#25231F] py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:bg-[#A47B49] disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Request Consultation'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/918217584642"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Geetha Ventures"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 border border-[#25231F]/20 bg-[#25231F] px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F0E6] shadow-xl transition-transform hover:scale-105 hover:bg-[#A47B49]"
      >
        <MessageCircle size={17} className="text-[#C2A16B]" />
        <span className="hidden sm:inline">WhatsApp · 82175 84642</span>
      </a>
    </section>
  );
}
