import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Building2, CheckCircle2, Sparkles } from 'lucide-react';
import { contactService } from '../services/contactService';

interface ContactPageProps {
  navigate?: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setLoading(true);
    setError('');

    try {
      const success = await contactService.sendContactMessage({ name, email, phone, message });

      if (success) {
        setSubmitted(true);
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      } else {
        setError('Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF6F0] min-h-0 py-10 px-4 sm:px-6 lg:px-8 space-y-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Banner */}
        <div className="bg-[#5C1318] text-white p-8 sm:p-10 rounded-3xl border border-[#D4AF37]/30 shadow-lg text-center space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 opacity-10 pointer-events-none">
            <Sparkles className="w-48 h-48 text-[#D4AF37]" />
          </div>
          <span className="inline-block text-[#D4AF37] text-xs font-bold uppercase tracking-widest bg-[#D4AF37]/10 px-3 py-1 rounded-full border border-[#D4AF37]/30 font-sans">
            We'd Love to Hear From You
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">Contact Maa Kesar</h1>
          <p className="text-xs sm:text-sm text-[#EAD8C0] max-w-xl mx-auto leading-relaxed font-sans">
            Have questions about 100% pure Grade-1 Kashmir Mongra Saffron, bulk corporate orders, or wedding gifting? Reach out to us anytime.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Corporate Office (Deccan Gymkhana) */}
          <div className="bg-white p-6 rounded-2xl border border-[#EAD8C0] space-y-3 shadow-2xs hover:shadow-md transition duration-200">
            <div className="w-10 h-10 bg-[#FAF6F0] rounded-xl flex items-center justify-center text-[#5C1318] border border-[#EAD8C0]">
              <MapPin className="w-5 h-5 text-[#D96B27]" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#5C1318]">Corporate Office</h3>
              <p className="text-xs font-semibold text-[#D96B27] mt-0.5 font-sans">Deccan Gymkhana, Pune</p>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              <strong>SAYALI IMPEX</strong><br />
              1st Floor, Deccan Square, Bhandarkar Road Lane 1,<br />
              Deccan Gymkhana, Pune – 411004, Maharashtra
            </p>
          </div>

          {/* Card 2: Kashmir Processing Unit */}
          <div className="bg-white p-6 rounded-2xl border border-[#EAD8C0] space-y-3 shadow-2xs hover:shadow-md transition duration-200">
            <div className="w-10 h-10 bg-[#FAF6F0] rounded-xl flex items-center justify-center text-[#5C1318] border border-[#EAD8C0]">
              <Building2 className="w-5 h-5 text-[#D96B27]" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#5C1318]">Farm & Packing Unit</h3>
              <p className="text-xs font-semibold text-[#D96B27] mt-0.5 font-sans">Srinagar, Kashmir</p>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              53, Frestabal, Pampore Saffron Belt,<br />
              Pulwama District, Srinagar,<br />
              Jammu & Kashmir – 192121
            </p>
          </div>

          {/* Card 3: Direct Support */}
          <div className="bg-white p-6 rounded-2xl border border-[#EAD8C0] space-y-3 shadow-2xs hover:shadow-md transition duration-200">
            <div className="w-10 h-10 bg-[#FAF6F0] rounded-xl flex items-center justify-center text-[#5C1318] border border-[#EAD8C0]">
              <Phone className="w-5 h-5 text-[#D96B27]" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-[#5C1318]">Phone & Email</h3>
              <p className="text-xs font-semibold text-[#D96B27] mt-0.5 font-sans">Mon–Sat: 10:00 AM – 6:00 PM</p>
            </div>
            <div className="text-xs text-gray-600 space-y-1.5 font-sans">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gray-400" />
                <a href="tel:9422525987" className="hover:text-[#5C1318] font-medium text-gray-800 transition">
                  +91 9422525987
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gray-400" />
                <a href="mailto:sayalidigi@gmail.com" className="hover:text-[#5C1318] font-medium text-gray-800 transition">
                  sayalidigi@gmail.com
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Main Section: Form & Support Highlights */}
        <div className="bg-white rounded-3xl border border-[#EAD8C0] p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Form Side */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#5C1318]">Send Us a Message</h2>
              <p className="text-xs text-gray-600 mt-1 font-sans">
                Fill out the details below and our team will reach out within 24 business hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-green-50 border border-green-200 rounded-2xl text-center space-y-3 font-sans">
                <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto" />
                <h3 className="font-serif font-bold text-lg text-green-900">Message Received!</h3>
                <p className="text-xs text-green-800 max-w-md mx-auto font-sans">
                  Thank you for reaching out to Maa Kesar. We have received your inquiry and will respond shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs font-bold text-[#5C1318] hover:underline font-sans"
                >
                  Send another message →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                {error && (
                  <div className="p-3 text-xs bg-red-50 text-red-700 border border-red-200 rounded-xl font-sans">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1 font-sans">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27] transition font-sans"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-700 mb-1 font-sans">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. priya@example.com"
                      className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27] transition font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1 font-sans">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 94225 25987"
                    className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27] transition font-sans"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1 font-sans">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message or inquiry details here..."
                    className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27] transition resize-y font-sans"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#5C1318] hover:bg-[#430d11] text-white font-bold text-xs px-8 py-3.5 rounded-xl transition shadow-md hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2 font-sans"
                >
                  {loading ? (
                    'Sending Message...'
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#D4AF37]" /> Send Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Side: Quick Info Box */}
          <div className="bg-[#FAF6F0] rounded-2xl p-6 border border-[#EAD8C0] space-y-5 self-start font-sans">
            <h3 className="font-serif font-bold text-base text-[#5C1318]">Why Choose Maa Kesar?</h3>
            <ul className="space-y-3 text-xs text-gray-700 font-sans">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#5C1318]/10 text-[#5C1318] flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">✓</span>
                <span><strong>100% Pure Kashmir Mongra Saffron:</strong> Direct from Pampore fields with ISO & GI tag certifications.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#5C1318]/10 text-[#5C1318] flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">✓</span>
                <span><strong>Corporate & Wedding Gifting:</strong> Customized luxury gift packaging available for special events.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#5C1318]/10 text-[#5C1318] flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">✓</span>
                <span><strong>Fast Pan-India Delivery:</strong> Express dispatch with order tracking updates via WhatsApp & SMS.</span>
              </li>
            </ul>

            <div className="pt-4 border-t border-[#EAD8C0] text-[11px] text-gray-500 flex items-center gap-2 font-sans">
              <Clock className="w-4 h-4 text-[#D96B27] shrink-0" />
              <span>Available Monday – Saturday<br />10:00 AM – 6:00 PM IST</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};