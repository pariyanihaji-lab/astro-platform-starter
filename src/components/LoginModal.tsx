import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const { login } = useAuth();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [generatedOTP, setGeneratedOTP] = useState('');

  if (!isOpen) return null;

  const handleSendOTP = () => {
    if (phone.length === 10) {
      // Generate a simple 6-digit OTP for demo
      const newOTP = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOTP(newOTP);
      setStep('otp');
      // In production, this would call an API to send SMS
      alert(`Demo OTP: ${newOTP}`);
    }
  };

  const handleVerifyOTP = () => {
    if (otp === generatedOTP) {
      login(phone);
      onClose();
      setPhone('');
      setOtp('');
      setStep('phone');
    } else {
      alert('Invalid OTP');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">{t('loginWithOTP')}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
            ×
          </button>
        </div>

        {step === 'phone' ? (
          <div>
            <label className="block mb-2 font-medium">{t('enterMobile')}</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="10 digit number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
              maxLength={10}
            />
            <button
              onClick={handleSendOTP}
              disabled={phone.length !== 10}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
            >
              {t('sendOTP')}
            </button>
          </div>
        ) : (
          <div>
            <label className="block mb-2 font-medium">{t('enterOTP')}</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="6 digit OTP"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
              maxLength={6}
            />
            <button
              onClick={handleVerifyOTP}
              disabled={otp.length !== 6}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400 mb-2"
            >
              {t('verify')}
            </button>
            <button
              onClick={() => setStep('phone')}
              className="w-full text-blue-600 hover:underline"
            >
              {t('resendOTP')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
