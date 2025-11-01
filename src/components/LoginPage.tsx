import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import Navbar from './Navbar';
import Footer from './Footer';
import AppWrapper from './AppWrapper';

function LoginPageContent() {
  const { t } = useLanguage();
  const { user, login, sendOTP } = useAuth();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      window.location.href = '/';
    }
  }, [user]);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (phone.length !== 10) {
      setError(t('Please enter a valid 10-digit mobile number', 'कृपया 10 अंकों का मोबाइल नंबर दर्ज करें'));
      return;
    }

    setLoading(true);
    const success = await sendOTP(phone);
    setLoading(false);

    if (success) {
      setOtpSent(true);
    } else {
      setError(t('Failed to send OTP', 'OTP भेजने में विफल'));
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (otp.length !== 4) {
      setError(t('Please enter a valid 4-digit OTP', 'कृपया 4 अंकों का OTP दर्ज करें'));
      return;
    }

    setLoading(true);
    const success = await login(phone, otp);
    setLoading(false);

    if (success) {
      window.location.href = '/';
    } else {
      setError(t('Invalid OTP', 'गलत OTP'));
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            {t('Login', 'लॉगिन')}
          </h1>

          {!otpSent ? (
            <form onSubmit={handleSendOTP}>
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t('Mobile Number', 'मोबाइल नंबर')}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition disabled:bg-gray-400"
              >
                {loading ? t('Sending...', 'भेज रहे हैं...') : t('Send OTP', 'OTP भेजें')}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t('Enter OTP', 'OTP दर्ज करें')}
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="4-digit OTP"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-2xl tracking-widest"
                  required
                  autoFocus
                />
                <p className="text-sm text-gray-500 mt-2">
                  {t('OTP sent to', 'OTP भेजा गया')} {phone}
                </p>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition disabled:bg-gray-400 mb-3"
              >
                {loading ? t('Verifying...', 'सत्यापित कर रहे हैं...') : t('Verify & Login', 'सत्यापित करें और लॉगिन करें')}
              </button>

              <button
                type="button"
                onClick={() => {
                  setOtpSent(false);
                  setOtp('');
                  setError('');
                }}
                className="w-full text-blue-600 hover:text-blue-800 font-semibold"
              >
                {t('Change Number', 'नंबर बदलें')}
              </button>
            </form>
          )}

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 text-center">
              {t('Login to access special features. Admin users can edit prices and products.', 'विशेष सुविधाओं तक पहुंचने के लिए लॉगिन करें। एडमिन उपयोगकर्ता कीमतें और उत्पाद संपादित कर सकते हैं।')}
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function LoginPage() {
  return (
    <AppWrapper>
      <LoginPageContent />
    </AppWrapper>
  );
}
