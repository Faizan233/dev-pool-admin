'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Mail, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function VerifyEmailPage() {
  const t = useTranslations('auth');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus(Math.random() > 0.2 ? 'success' : 'error');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-admin-primary/5 via-white to-admin-accent/5 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex mb-6">
            <Image src="/logo.svg" alt="PoolMatch" width={160} height={40} />
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
          <div className="text-center mb-6">
            {/* Loading State */}
            {status === 'loading' && (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 mx-auto mb-4"
                >
                  <Loader2 className="w-16 h-16 text-admin-primary" />
                </motion.div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('verifyingEmail')}</h2>
                <p className="text-slate-500">{t('verifyingEmailMessage')}</p>
              </>
            )}

            {/* Success State */}
            {status === 'success' && (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </motion.div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('emailVerified')}</h2>
                <p className="text-slate-500">
                  {t('emailVerifiedMessage')}
                </p>
              </>
            )}

            {/* Error State */}
            {status === 'error' && (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <XCircle className="w-8 h-8 text-red-600" />
                </motion.div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('verificationFailed')}</h2>
                <p className="text-slate-500">
                  {t('verificationFailedMessage')}
                </p>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {status === 'success' && (
              <Link
                href="/dashboard"
                className="block w-full py-3 bg-gradient-to-br from-admin-primary to-admin-secondary text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-admin-primary/25 text-center"
              >
                {t('goToDashboard')}
              </Link>
            )}

            {status === 'error' && (
              <>
                <button
                  onClick={() => setStatus('loading')}
                  className="w-full py-3 bg-gradient-to-br from-admin-primary to-admin-secondary text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-admin-primary/25"
                >
                  {t('resendVerification')}
                </button>
                <Link
                  href="/support"
                  className="block w-full py-3 border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors text-center"
                >
                  {t('contactSupport')}
                </Link>
              </>
            )}

            {status === 'loading' && (
              <div className="bg-slate-50 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-admin-primary flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-600">
                    <p className="font-medium text-slate-900 mb-1">{t('checkEmail')}</p>
                    <p>{t('checkEmailMessage')}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              {t('needHelp')}{' '}
              <Link href="/support" className="text-admin-primary hover:text-admin-secondary font-semibold">
                {t('contactSupport')}
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
