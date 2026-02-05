import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Server, Mail, Lock, User, ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from './ui/Button';
import { api } from '../services/api';

interface AuthProps {
  onLogin: () => void;
  onNavigate: (view: string) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin, onNavigate }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
      email: '',
      password: '',
      username: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({
          ...formData,
          [e.target.name]: e.target.value
      });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
        if (isLogin) {
            // Simulate WHMCS Login
            await api.login(formData.email, formData.password);
        } else {
            // Simulate WHMCS Registration
            await api.register(formData);
        }
        // If successful, proceed
        onLogin();
    } catch (error) {
        console.error("Auth error", error);
        alert("Authentication failed. Please check your credentials.");
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zyro-600/20 rounded-full blur-[120px] -z-10" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-slate-800 shadow-2xl relative z-10 mx-4"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-zyro-400 to-zyro-600 flex items-center justify-center text-white mb-4 shadow-lg shadow-zyro-500/20">
            <Server size={24} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            {isLogin ? 'Client Area Login' : 'Create Account'}
          </h2>
          <p className="text-slate-400 text-sm">
            {isLogin 
              ? 'Access your server dashboard and billing.' 
              : 'This will create a billing account and grant access to the panel.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 uppercase ml-1">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="text"
                  name="username"
                  required 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-zyro-500 transition-colors"
                  placeholder="GamerTag123"
                  value={formData.username}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 uppercase ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="email" 
                name="email"
                required 
                className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-zyro-500 transition-colors"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-semibold text-slate-300 uppercase">Password</label>
                {isLogin && <button type="button" className="text-xs text-zyro-400 hover:text-zyro-300">Forgot?</button>}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="password" 
                name="password"
                required 
                className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-zyro-500 transition-colors"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="pt-2">
            <Button 
                variant="primary" 
                className="w-full justify-center" 
                disabled={isLoading}
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  {isLogin ? 'Login' : 'Register & Create Billing Account'}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-800 text-center">
          <p className="text-slate-400 text-sm">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
                onClick={() => setIsLogin(!isLogin)} 
                className="text-zyro-400 hover:text-white font-medium transition-colors"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
        
        <div className="mt-4 text-center">
            <button onClick={() => onNavigate('landing')} className="text-xs text-slate-500 hover:text-slate-300">
                ← Back to Home
            </button>
        </div>
      </motion.div>
    </div>
  );
};