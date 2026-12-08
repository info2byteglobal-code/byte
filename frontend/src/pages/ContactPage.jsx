import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ByteFullLogo } from '../components/Brand.jsx';
import { useSiteData, toTel } from '../services/api.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (f) => {
  const errors = {};
  if (f.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(f.email.trim())) errors.email = 'Please enter a valid work email address.';
  if (f.message.trim().length < 10) errors.message = 'Please describe your inquiry (at least 10 characters).';
  return errors;
};

const inputCls = (err) =>
  `w-full px-4 py-3 rounded-xl bg-white border focus:outline-none text-sm ${
    err ? 'border-red-400 focus:border-red-500' : 'border-slate-300 focus:border-[#0A74FF]'
  }`;

export default function ContactPage() {
  const onNavigate = useNavigate();
  const [params] = useSearchParams();
  const { company, services, countries } = useSiteData();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    country: 'India',
    service: params.get('service') || 'Artificial Intelligence',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (params.get('service')) {
      setFormData((prev) => ({ ...prev, service: params.get('service') }));
    }
  }, [params]);

  const setField = (key) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate(formData);
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    const subject = encodeURIComponent(`Website Inquiry - ${formData.service}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Company: ${formData.company}\n` +
      `Country: ${formData.country}\n` +
      `Service: ${formData.service}\n\n` +
      `Message:\n${formData.message}`
    );

    setErrorMsg('');
    setStatus('success');
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  };

  const reset = () => {
    setFormData((prev) => ({ ...prev, name: '', email: '', company: '', message: '' }));
    setFieldErrors({});
    setStatus('idle');
  };

  const loading = false;

  return (
    <div className="page-fade pt-20 bg-white text-[#0A0A0C]">
      <section className="bg-[#070B14] text-white py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FFD200]">START A CONVERSATION</span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl mt-3 max-w-4xl leading-tight">
            Tell us what you’re building.
          </h1>
          <p className="text-base sm:text-lg text-gray-300 mt-4 max-w-2xl leading-relaxed">
            Have a project in mind, a team to build, or an operational challenge to solve? Our Hyderabad headquarters and
            global delivery leads respond within one business day.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div className="p-8 sm:p-12 rounded-3xl bg-emerald-50 border border-emerald-200 text-center" role="status">
                <div className="w-16 h-16 rounded-full bg-[#00B140] text-white flex items-center justify-center text-2xl mx-auto font-bold">
                  ✓
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl mt-5">Your email draft is ready, {formData.name}.</h3>
                <p className="text-gray-700 mt-3 max-w-md mx-auto text-sm sm:text-base">
                  Your email application should open with your inquiry details addressed to <strong>{company.email}</strong>. Review and send the email to complete your inquiry. This website does not store form submissions.
                </p>
                <button onClick={reset} className="mt-7 px-6 py-3 rounded-full bg-[#070B14] text-white text-sm font-semibold">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200 space-y-5">
                {status === 'error' && (
                  <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-mono uppercase text-gray-600 mb-2">Full Name *</label>
                    <input
                      id="c-name"
                      type="text"
                      value={formData.name}
                      onChange={setField('name')}
                      placeholder="Arjun Sharma"
                      autoComplete="name"
                      className={inputCls(fieldErrors.name)}
                    />
                    {fieldErrors.name && <p className="text-xs text-red-600 mt-1.5">{fieldErrors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-mono uppercase text-gray-600 mb-2">Work Email *</label>
                    <input
                      id="c-email"
                      type="email"
                      value={formData.email}
                      onChange={setField('email')}
                      placeholder="arjun@enterprise.com"
                      autoComplete="email"
                      className={inputCls(fieldErrors.email)}
                    />
                    {fieldErrors.email && <p className="text-xs text-red-600 mt-1.5">{fieldErrors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-company" className="block text-xs font-mono uppercase text-gray-600 mb-2">Company / Organization</label>
                    <input
                      id="c-company"
                      type="text"
                      value={formData.company}
                      onChange={setField('company')}
                      placeholder="Enterprise Corp"
                      autoComplete="organization"
                      className={inputCls()}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-country" className="block text-xs font-mono uppercase text-gray-600 mb-2">Country / Region</label>
                    <select id="c-country" value={formData.country} onChange={setField('country')} className={inputCls()}>
                      {countries.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-service" className="block text-xs font-mono uppercase text-gray-600 mb-2">Area of Interest</label>
                  <select id="c-service" value={formData.service} onChange={setField('service')} className={inputCls()}>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    {!services.some((s) => s.title === formData.service) && (
                      <option value={formData.service}>{formData.service}</option>
                    )}
                  </select>
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-xs font-mono uppercase text-gray-600 mb-2">Project Scope or Inquiry *</label>
                  <textarea
                    id="c-message"
                    rows="4"
                    value={formData.message}
                    onChange={setField('message')}
                    placeholder="Tell us about your timeline, goals, and technical or talent requirements..."
                    className={inputCls(fieldErrors.message)}
                  />
                  {fieldErrors.message && <p className="text-xs text-red-600 mt-1.5">{fieldErrors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#0A74FF] hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/20"
                >
                  Submit Inquiry →
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#070B14] text-white space-y-5">
              <ByteFullLogo compact onClick={() => onNavigate('/')} />
              <p className="text-sm text-gray-400 leading-relaxed">{company.description}</p>
              <div className="pt-4 border-t border-white/10 space-y-4 text-sm">
                <div>
                  <span className="font-mono text-xs text-[#FFD200] uppercase block">Global Headquarters</span>
                  <p className="text-gray-200 mt-1">{company.address}</p>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#FFD200] uppercase block">Office of the CEO</span>
                  <a href={toTel(company.ceoPhone)} className="block text-gray-200 mt-1 hover:underline">{company.ceoPhone}</a>
                  <a href={`mailto:${company.ceoEmail}`} className="block text-sky-400 hover:underline">{company.ceoEmail}</a>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#FFD200] uppercase block">HR & Talent Desk</span>
                  <a href={toTel(company.hrPhone)} className="block text-gray-200 mt-1 hover:underline">{company.hrPhone}</a>
                  <a href={`mailto:${company.hrEmail}`} className="block text-sky-400 hover:underline">{company.hrEmail}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
