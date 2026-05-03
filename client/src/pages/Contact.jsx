import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp } from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { contactAPI } from '../services/api';

const initialForm = { name: '', email: '', phone: '', subject: '', message: '' };

const contactInfo = [
  {
    icon: FaMapMarkerAlt,
    title: 'Our Office',
    lines: ['Buddhanagar, New Baneshwor,', 'Kathmandu, Nepal 44600'],
    color: 'bg-blue-500/10 text-blue-400',
  },
  {
    icon: FaPhone,
    title: 'Phone',
    lines: ['+977-9876543210', '+977-01-4567890'],
    href: 'tel:+977-9876543210',
    color: 'bg-green-500/10 text-green-400',
  },
  {
    icon: FaEnvelope,
    title: 'Email',
    lines: ['info@shreyaconstruction.com.np', 'projects@shreyaconstruction.com.np'],
    href: 'mailto:info@shreyaconstruction.com.np',
    color: 'bg-[#d4a843]/10 text-[#d4a843]',
  },
  {
    icon: FaClock,
    title: 'Working Hours',
    lines: ['Sun – Fri: 9:00 AM – 6:00 PM', 'Saturday: Closed'],
    color: 'bg-purple-500/10 text-purple-400',
  },
];

export default function Contact() {
  const [form, setForm]       = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors]   = useState({});
  const [sent, setSent]       = useState(false);

  useEffect(() => { document.title = 'Contact Us — Shreya Construction Pvt. Ltd.'; }, []);

  const validate = () => {
    const errs = {};
    if (!form.name.trim())    errs.name    = 'Name is required';
    if (!form.email.trim())   errs.email   = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    try {
      await contactAPI.submit(form);
      toast.success("धन्यवाद! We'll get back to you within 24 hours regarding your inquiry.");
      setForm(initialForm);
      setErrors({});
      setSent(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputBase = 'w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all duration-200 bg-white';
  const inputClass = (field) =>
    `${inputBase} ${errors[field]
      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
      : 'border-slate-200 focus:border-[#d4a843] focus:ring-[#d4a843]/15'
    }`;

  return (
    <div className="pt-20 overflow-x-hidden">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#060e1c] via-[#0b1d35] to-[#0f2545]" />
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d4a843 1px, transparent 0)`, backgroundSize: '36px 36px' }}
        />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4a843]/6 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#d4a843]" />
              <span className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.2em]">सम्पर्क गर्नुहोस्</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Let's Build Nepal's<br />
              <span className="gradient-text">Future Together</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              Government project inquiries, PPMO tender discussions, BOQ consultations, or site
              visits — we're ready to help. Reach out and our team will respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Main Content ─────────────────────────────────────── */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* ── Left: Info ─────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-5"
            >
              <div>
                <h2 className="text-2xl font-bold text-[#0b1d35] mb-1">Contact Information</h2>
                <p className="text-slate-500 text-sm">Reach us through any of these channels.</p>
              </div>

              {contactInfo.map((item) => (
                <div key={item.title} className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-slate-100 card-shadow">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                    <item.icon size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0b1d35] text-sm mb-1">{item.title}</h4>
                    {item.lines.map((line, i) =>
                      item.href && i === 0 ? (
                        <a key={i} href={item.href} className="block text-slate-500 text-sm hover:text-[#d4a843] transition-colors">
                          {line}
                        </a>
                      ) : (
                        <p key={i} className="text-slate-500 text-sm">{line}</p>
                      )
                    )}
                  </div>
                </div>
              ))}

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/9779876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25d366] text-white rounded-2xl p-5 hover:bg-[#20bd5a] transition-colors group"
              >
                <FaWhatsapp size={24} />
                <div>
                  <p className="font-bold text-sm">Chat on WhatsApp</p>
                  <p className="text-white/80 text-xs">टेन्डर सम्बन्धी छिटो जवाफ</p>
                </div>
              </a>

              {/* Map */}
              <div className="h-52 rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <iframe
                  title="Shreya Construction Pvt. Ltd. — Buddhanagar, Kathmandu"
                  src="https://maps.google.com/maps?q=Shreya+Construction+Pvt.+Ltd.+Buddhanagar+Kathmandu+Nepal&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%" height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>

            {/* ── Right: Form ────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-2xl p-8 border border-slate-100 card-shadow">
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="text-6xl mb-4">✅</div>
                    <h3 className="text-2xl font-bold text-[#0b1d35] mb-2">Message Sent!</h3>
                    <p className="text-slate-500 mb-6">धन्यवाद! We'll get back to you within 24 hours regarding your inquiry.</p>
                    <button
                      onClick={() => setSent(false)}
                      className="px-6 py-3 bg-[#0b1d35] text-white rounded-xl text-sm font-semibold hover:bg-[#163260] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <div className="mb-7">
                      <h2 className="text-2xl font-bold text-[#0b1d35] mb-1">Send Us a Message</h2>
                      <p className="text-slate-400 text-sm">We typically respond within 24 hours.</p>
                    </div>

                    <form onSubmit={handleSubmit} noValidate>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                            Full Name <span className="text-red-400">*</span>
                          </label>
                          <input type="text" name="name" value={form.name} onChange={handleChange}
                            placeholder="Rajesh Shrestha" className={inputClass('name')} />
                          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                            Email Address <span className="text-red-400">*</span>
                          </label>
                          <input type="email" name="email" value={form.email} onChange={handleChange}
                            placeholder="rajesh@example.com" className={inputClass('email')} />
                          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                            Phone Number
                          </label>
                          <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                            placeholder="+977-98XXXXXXXX" className={inputClass('phone')} />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                            Subject
                          </label>
                          <select name="subject" value={form.subject} onChange={handleChange} className={inputClass('subject')}>
                            <option value="">Select a subject</option>
                            <option value="General Inquiry">General Inquiry</option>
                            <option value="Tender Inquiry">Tender / PPMO Inquiry</option>
                            <option value="Road Construction">Road Construction</option>
                            <option value="Bridge Construction">Bridge Construction</option>
                            <option value="Building Construction">Building Construction</option>
                            <option value="BOQ Preparation">BOQ Preparation</option>
                            <option value="Site Visit Request">Site Visit Request</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div className="mb-6">
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                          Message <span className="text-red-400">*</span>
                        </label>
                        <textarea name="message" value={form.message} onChange={handleChange} rows={6}
                          placeholder="Tell us about the tender/project — district, project type, estimated budget in NPR..."
                          className={`${inputClass('message')} resize-none`}
                        />
                        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-gradient-to-r from-[#0b1d35] to-[#163260] text-white font-bold rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2.5 text-sm"
                      >
                        {loading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending your message...
                          </>
                        ) : (
                          <>
                            <FiSend size={15} /> Send Message
                          </>
                        )}
                      </button>

                      <p className="text-center text-slate-400 text-xs mt-4">
                        🔒 Your information is secure and will never be shared.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
