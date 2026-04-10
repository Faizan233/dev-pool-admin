'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const t = useTranslations('auth');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-admin-primary/5 via-white to-admin-accent/5 flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-admin-primary to-admin-dark p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10" />
        <div className="relative z-10">
          <Link href="/">
            <Image src="/logo.svg" alt="PoolMatch" width={160} height={40} className="brightness-0 invert" />
          </Link>
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white mb-4">
            Admin Dashboard
          </h1>
          <p className="text-white/80 text-lg">
            Manage the entire PoolMatch platform — users, providers, partners,
            orders, and analytics from one central hub.
          </p>
          <div className="flex gap-8 mt-8">
            <div>
              <p className="text-3xl font-bold text-white">25K+</p>
              <p className="text-white/70">Total Users</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">5,000+</p>
              <p className="text-white/70">Active Providers</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">$5M+</p>
              <p className="text-white/70">Platform Revenue</p>
            </div>
          </div>
        </div>
        <div className="relative z-10 text-white/60 text-sm">
          &copy; {new Date().getFullYear()} PoolMatch. All rights reserved.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-8">
            <Link href="/">
              <Image src="/logo.svg" alt="PoolMatch" width={160} height={40} />
            </Link>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">{t('loginTitle')}</h2>
            <p className="text-slate-500 mt-2">{t('loginSubtitle')}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                {t('email')}
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none transition-shadow"
                  placeholder="admin@poolmatch.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                {t('password')}
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-12 pr-12 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none transition-shadow"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                  className="w-4 h-4 text-admin-primary border-slate-300 rounded focus:ring-admin-primary"
                />
                <span className="text-sm text-slate-600">{t('rememberMe')}</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-admin-primary hover:text-admin-secondary font-medium">
                {t('forgotPassword')}
              </Link>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-br from-admin-primary to-admin-secondary text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-admin-primary/25"
            >
              {t('login')}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-sm text-amber-800">
              <strong>Admin Access Only:</strong> This portal is restricted to authorized administrators.
              Contact your system administrator if you need access.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
