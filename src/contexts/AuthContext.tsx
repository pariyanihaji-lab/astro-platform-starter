import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { shopInfo } from '../data/shopInfo';

interface User {
  phone: string;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (phone: string, otp: string) => Promise<boolean>;
  logout: () => void;
  sendOTP: (phone: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [otpStore, setOtpStore] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const sendOTP = async (phone: string): Promise<boolean> => {
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    setOtpStore(prev => ({ ...prev, [phone]: otp }));
    
    console.log(`OTP for ${phone}: ${otp}`);
    alert(`OTP sent to ${phone}: ${otp}\n(In production, this would be sent via SMS)`);
    
    return true;
  };

  const login = async (phone: string, otp: string): Promise<boolean> => {
    if (otpStore[phone] === otp) {
      const newUser: User = {
        phone,
        isAdmin: phone === shopInfo.adminPhone
      };
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      setOtpStore(prev => {
        const newStore = { ...prev };
        delete newStore[phone];
        return newStore;
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, sendOTP }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
