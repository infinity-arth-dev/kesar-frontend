import React, { useState } from 'react';
import { User, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface RegisterPageProps {
  navigate: (path: string) => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ navigate }) => {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Full Name is required');
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }

    setSubmitting(true);

    const res = await register(name.trim(), email.trim(), password, phone.trim());
    setSubmitting(false);

    if (res.success) {
      navigate('/account');
    } else {
      setErrorMsg(res.message || 'Registration failed');
    }
  };

  return (
    <div className="bg-[#FAF6F0] min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="bg-white max-w-md w-full p-8 rounded-3xl border border-[#EAD8C0] shadow-xl space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#5C1318] text-[#D4AF37] rounded-2xl flex items-center justify-center mx-auto border border-[#D4AF37]/40 shadow-xs">
            <User className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#5C1318]">Create Maa Kesar Account</h2>
          <p className="text-xs text-gray-600">Join our family to receive pure Kashmir harvest updates and member rewards.</p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl font-semibold flex items-center gap-2 border border-red-200">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Priya Sharma"
              className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. priya@example.com"
              className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Phone Number (Optional)</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Password *</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1">Confirm Password *</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-xs py-3.5 rounded-xl transition shadow-md disabled:opacity-50"
          >
            {submitting ? 'Creating Account...' : 'Register Account'}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-gray-100 text-xs text-gray-600">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/account/login')}
            className="text-[#5C1318] font-bold hover:underline"
          >
            Sign In Here
          </button>
        </div>

      </div>
    </div>
  );
};
