import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';

const PROPERTY_TYPES = ['Apartment', 'Independent House', 'Villa', 'Commercial Property', 'Office'];
const PROPERTY_SIZES = ['1BHK', '2BHK', '3BHK', '4BHK', 'Custom Size'];
const SERVICE_OPTIONS = [
  'Turnkey Projects',
  'Luxury Interior',
  'Architectural Planning',
  'Design & Consultation',
  'Estimation & Costing',
];
const STYLE_OPTIONS = [
  'Modern',
  'Contemporary',
  'Minimalist',
  'Luxury',
  'Scandinavian',
  'Japandi',
  'Traditional',
];
const BUDGET_OPTIONS = [
  'Under ₹5 lakh',
  '₹5–10 lakh',
  '₹10–20 lakh',
  '₹20–35 lakh',
  'Above ₹35 lakh',
  'Not decided',
];

interface ConfiguratorSectionProps {
  preselectedService?: string | null;
  preselectedStyle?: string | null;
}

export function ConfiguratorSection({
  preselectedService,
  preselectedStyle,
}: ConfiguratorSectionProps) {
  const [step, setStep] = useState(1);
  const [propertyType, setPropertyType] = useState('Apartment');
  const [propertySize, setPropertySize] = useState('3BHK');
  const [services, setServices] = useState<string[]>(['Luxury Interior']);
  const [style, setStyle] = useState('Modern');
  const [budget, setBudget] = useState('₹10–20 lakh');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [areaSqft, setAreaSqft] = useState('');
  const [preferredContact, setPreferredContact] = useState('Phone');
  const [notes, setNotes] = useState('');

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
      setStep(3);
      setSubmittedRef(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedStyle) {
      setStyle(preselectedStyle);
      setStep(4);
      setSubmittedRef(null);
    }
  }, [preselectedStyle]);

  const toggleService = (item: string) => {
    setServices((prev) => {
      if (prev.includes(item)) {
        const next = prev.filter((s) => s !== item);
        return next.length ? next : [item];
      }
      return [...prev, item];
    });
  };

  const validateDetails = () => {
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return false;
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      setError('Please enter a valid phone number.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (location.trim().length < 2) {
      setError('Please enter your project location (e.g. Hassan, Karnataka).');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async () => {
    if (!validateDetails()) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          property_type: propertyType,
          property_size: areaSqft ? `${propertySize} (${areaSqft})` : propertySize,
          spaces: services,
          style,
          budget,
          city: location.trim(),
          area: areaSqft.trim() || location.trim(),
          full_name: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          preferred_contact: preferredContact,
          notes: notes.trim(),
          source: 'project_planner',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to submit enquiry. Please check your details.');
        return;
      }
      setSubmittedRef(data.reference_code || 'GV-CONFIRMED');
    } catch {
      setError('Network error while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="configurator" className="border-t border-[#25231F]/10 bg-[#F5F0E6] py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47B49]">
            Interactive Project Planner
          </p>
          <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#25231F] sm:text-5xl">
            Let&apos;s Design Your Dream Space
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#8A8379]">
            Configure your property type, required services, preferred style, and declared budget range to receive a tailored consultation.
          </p>
        </div>

        <div className="mt-12 border border-[#25231F]/15 bg-[#EDE5D7] p-7 sm:p-10 shadow-sm">
          {!submittedRef && (
            <div className="mb-8 flex items-center justify-between border-b border-[#25231F]/12 pb-4 text-xs">
              <span className="font-medium uppercase tracking-[0.16em] text-[#A47B49]">
                Step {step} of 7
              </span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <span
                    key={n}
                    className={`h-1.5 w-5 transition-colors ${
                      n <= step ? 'bg-[#25231F]' : 'bg-[#25231F]/15'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {submittedRef ? (
            <div className="py-10 text-center">
              <CheckCircle2 size={44} className="mx-auto text-[#A47B49]" />
              <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A47B49]">
                Reference: {submittedRef}
              </p>
              <h3 className="mt-2 font-serif-editorial text-3xl text-[#25231F]">
                Consultation Request Confirmed
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#25231F]/80">
                Thank you, {fullName}. Your brief for {location} has been saved. Our team will reach out via {preferredContact} ({phone}).
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href={`https://wa.me/918217584642?text=${encodeURIComponent(
                    `Hello Geetha Ventures, I just submitted Project Brief ${submittedRef} for ${propertyType} (${propertySize}) in ${location}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25231F] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F0E6] hover:bg-[#A47B49]"
                >
                  <MessageCircle size={15} />
                  Connect on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setStep(1);
                  }}
                  className="border border-[#25231F] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#25231F] hover:bg-[#25231F] hover:text-[#F5F0E6] cursor-pointer"
                >
                  Plan Another Project
                </button>
              </div>
            </div>
          ) : (
            <>
              {step === 1 && (
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A8379]">
                    Step 1 — Property Type
                  </label>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {PROPERTY_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPropertyType(type)}
                        className={`border px-4 py-3.5 text-xs font-medium transition-colors cursor-pointer ${
                          propertyType === type
                            ? 'border-[#25231F] bg-[#25231F] text-[#F5F0E6]'
                            : 'border-[#25231F]/15 bg-[#F5F0E6]/70 text-[#25231F] hover:border-[#25231F]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A8379]">
                    Step 2 — Property Size
                  </label>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                    {PROPERTY_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setPropertySize(sz)}
                        className={`border px-4 py-3.5 text-xs font-medium transition-colors cursor-pointer ${
                          propertySize === sz
                            ? 'border-[#25231F] bg-[#25231F] text-[#F5F0E6]'
                            : 'border-[#25231F]/15 bg-[#F5F0E6]/70 text-[#25231F] hover:border-[#25231F]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A8379]">
                    Step 3 — Services Required (Multiple Selection)
                  </label>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SERVICE_OPTIONS.map((srv) => {
                      const active = services.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => toggleService(srv)}
                          className={`border px-4 py-3.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#A47B49] bg-[#A47B49] text-[#FFFFFF]'
                              : 'border-[#25231F]/15 bg-[#F5F0E6]/70 text-[#25231F] hover:border-[#25231F]'
                          }`}
                        >
                          {srv}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A8379]">
                    Step 4 — Preferred Style
                  </label>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {STYLE_OPTIONS.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStyle(st)}
                        className={`border px-4 py-3.5 text-xs font-medium transition-colors cursor-pointer ${
                          style === st
                            ? 'border-[#25231F] bg-[#25231F] text-[#F5F0E6]'
                            : 'border-[#25231F]/15 bg-[#F5F0E6]/70 text-[#25231F] hover:border-[#25231F]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 5 && (
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A8379]">
                    Step 5 — Customer-Declared Budget Range
                  </label>
                  <p className="mt-1 text-[11px] text-[#8A8379]">
                    These are indicative budget ranges to guide initial planning, not guaranteed project prices.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {BUDGET_OPTIONS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`border px-4 py-3.5 text-xs font-medium transition-colors cursor-pointer ${
                          budget === b
                            ? 'border-[#25231F] bg-[#25231F] text-[#F5F0E6]'
                            : 'border-[#25231F]/15 bg-[#F5F0E6]/70 text-[#25231F] hover:border-[#25231F]'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name *"
                    className="border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm outline-none focus:border-[#25231F]"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number *"
                    className="border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm outline-none focus:border-[#25231F]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm outline-none focus:border-[#25231F]"
                  />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Project Location (e.g. Hassan, Karnataka) *"
                    className="border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm outline-none focus:border-[#25231F]"
                  />
                  <input
                    type="text"
                    value={areaSqft}
                    onChange={(e) => setAreaSqft(e.target.value)}
                    placeholder="Approximate Area (e.g. 1,800 sq ft)"
                    className="border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm outline-none focus:border-[#25231F]"
                  />
                  <select
                    value={preferredContact}
                    onChange={(e) => setPreferredContact(e.target.value)}
                    className="border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm outline-none focus:border-[#25231F]"
                  >
                    <option value="Phone">Preferred Contact: Phone Call</option>
                    <option value="WhatsApp">Preferred Contact: WhatsApp</option>
                    <option value="Email">Preferred Contact: Email</option>
                  </select>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Requirements, site stage, or possession timeline..."
                    className="border border-[#25231F]/20 bg-[#F5F0E6] px-4 py-3 text-sm outline-none focus:border-[#25231F] sm:col-span-2"
                  />
                </div>
              )}

              {step === 7 && (
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif-editorial text-2xl text-[#25231F]">
                      Review Your Project Brief
                    </h3>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs uppercase tracking-[0.14em] text-[#A47B49] hover:underline cursor-pointer"
                    >
                      Edit Selections
                    </button>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 border border-[#25231F]/12 bg-[#F5F0E6] p-6 text-xs sm:grid-cols-2">
                    <p><strong>Property:</strong> {propertyType} · {propertySize} {areaSqft ? `(${areaSqft})` : ''}</p>
                    <p><strong>Style:</strong> {style}</p>
                    <p><strong>Services:</strong> {services.join(', ')}</p>
                    <p><strong>Budget Range:</strong> {budget}</p>
                    <p><strong>Location:</strong> {location}</p>
                    <p><strong>Contact:</strong> {fullName} · {phone} ({preferredContact})</p>
                  </div>
                </div>
              )}

              {error && <p className="mt-4 text-xs font-medium text-red-700">{error}</p>}

              <div className="mt-8 flex items-center justify-between border-t border-[#25231F]/12 pt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setStep((s) => s - 1);
                    }}
                    className="inline-flex items-center gap-2 border border-[#25231F]/25 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#25231F] cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 7 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (step === 6 && !validateDetails()) return;
                      setStep((s) => s + 1);
                    }}
                    className="inline-flex items-center gap-2 bg-[#25231F] px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#A47B49] cursor-pointer"
                  >
                    Continue
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-2 bg-[#25231F] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#A47B49] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'Submitting...' : 'REQUEST A CONSULTATION'}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
