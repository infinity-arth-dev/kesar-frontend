import React, { useState } from 'react';
import { Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LoginPageProps {
  navigate: (path: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ navigate }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    const res = await login(email, password);
    setSubmitting(false);

    if (res.success) {
      if (email.toLowerCase().includes('admin')) {
        navigate('/admin');
      } else {
        navigate('/account');
      }
    } else {
      setErrorMsg(res.message || 'Invalid email or password');
    }
  };

  return (
    <div className="bg-[#FAF6F0] min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="bg-white max-w-md w-full p-8 rounded-3xl border border-[#EAD8C0] shadow-xl space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#5C1318] text-[#D4AF37] rounded-2xl flex items-center justify-center mx-auto border border-[#D4AF37]/40 shadow-xs">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#5C1318]">Sign In to Maa Kesar</h2>
          <p className="text-xs text-gray-600">Access your saved orders, wishlist, and exclusive member discounts.</p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl font-semibold flex items-center gap-2 border border-red-200">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" /> {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. user@maakesar.com"
              className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
            />
          </div>

          <div>
            <div className="mb-1">
              <label className="block font-semibold text-gray-700">Password</label>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#FAF6F0] border border-[#EAD8C0] rounded-xl p-3 pr-10 text-xs text-gray-900 focus:outline-none focus:border-[#D96B27]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#D96B27] hover:bg-[#B84A12] text-white font-bold text-xs py-3.5 rounded-xl transition shadow-md"
          >
            {submitting ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-gray-100 text-xs text-gray-600">
          Don't have an account yet?{' '}
          <button
            onClick={() => navigate('/account/register')}
            className="text-[#5C1318] font-bold hover:underline"
          >
            Create New Account
          </button>
        </div>


      </div>
    </div>
  );
};