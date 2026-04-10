'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  ArrowLeft,
  CalendarCheck,
  User,
  Briefcase,
  Clock,
  MapPin,
  Mail,
  Phone,
  CheckCircle,
  XCircle,
  PlayCircle,
  RefreshCw,
  DollarSign,
  CreditCard,
  Calendar,
  FileText,
  Loader2,
  Percent
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockProviderBookings, BookingProvider } from '@/lib/mockData';
import type { BookingStatus } from '@/lib/mockData';

function getTimelineIndex(status: BookingStatus, timeline: { status: BookingStatus; label: string }[]): number {
  if (status === 'cancelled') return -1;
  return timeline.findIndex(s => s.status === status);
}

export default function BookingDetailPage() {
  const router = useRouter();
  const params = useParams();
  const t = useTranslations('bookings');
  const bookingId = params.id as string;

  const statusConfig: Record<BookingStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
    pending: { label: t('status.pending'), color: 'text-yellow-700', bg: 'bg-yellow-100', icon: <Clock className="w-4 h-4" /> },
    confirmed: { label: t('status.confirmed'), color: 'text-blue-700', bg: 'bg-blue-100', icon: <CheckCircle className="w-4 h-4" /> },
    in_progress: { label: t('status.in_progress'), color: 'text-purple-700', bg: 'bg-purple-100', icon: <PlayCircle className="w-4 h-4" /> },
    completed: { label: t('status.completed'), color: 'text-green-700', bg: 'bg-green-100', icon: <CheckCircle className="w-4 h-4" /> },
    cancelled: { label: t('status.cancelled'), color: 'text-red-700', bg: 'bg-red-100', icon: <XCircle className="w-4 h-4" /> }
  };

  const statusTimeline: { status: BookingStatus; label: string }[] = [
    { status: 'pending', label: t('detail.bookingCreated') },
    { status: 'confirmed', label: t('status.confirmed') },
    { status: 'in_progress', label: t('status.in_progress') },
    { status: 'completed', label: t('status.completed') }
  ];

  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState<BookingProvider | null>(null);

  useEffect(() => {
    const found = mockProviderBookings.find(b => b.id === bookingId);
    setBooking(found || null);
    setLoading(false);
  }, [bookingId]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 text-admin-primary animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (!booking) {
    return (
      <DashboardLayout>
        <div className="max-w-3xl mx-auto text-center py-16">
          <p className="text-gray-500 text-lg">{t('bookingNotFound')}</p>
          <button
            onClick={() => router.push('/bookings')}
            className="mt-4 px-4 py-2 text-admin-primary hover:underline"
          >
            {t('backToBookings')}
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const status = statusConfig[booking.status];
  const currentTimelineIdx = getTimelineIndex(booking.status, statusTimeline);

  // Price breakdown calculations
  const servicePrice = booking.totalAmount;
  const platformFee = Math.round(servicePrice * 0.10); // 10% platform fee
  const netAmount = servicePrice - platformFee;

  // Commission breakdown
  const platformCommission = 10; // 10%
  const partnerCommission = 5;   // 5%
  const providerShare = 85;      // 85%

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <button
          onClick={() => router.push('/bookings')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToBookings')}
        </button>

        {/* Booking Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-admin-primary/10 rounded-xl flex items-center justify-center">
                  <CalendarCheck className="w-6 h-6 text-admin-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{t('detail.bookingNumber', { id: booking.id })}</h1>
                  <p className="text-gray-500">
                    {t('detail.created', { date: new Date(booking.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${status.bg} ${status.color}`}>
                  {status.icon}
                  {status.label}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">{t('detail.totalAmount')}</p>
              <p className="text-3xl font-bold text-gray-900">${booking.totalAmount.toLocaleString()}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Customer Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl border border-gray-200 p-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              {t('detail.customerInformation')}
            </h2>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={booking.customer.avatar}
                alt={booking.customer.name}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100"
              />
              <div>
                <p className="font-semibold text-gray-900">{booking.customer.name}</p>
                <p className="text-sm text-gray-500">{t('detail.customer')}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{t('detail.email')}</p>
                  <p className="text-sm text-gray-900">{booking.customer.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{t('detail.phone')}</p>
                  <p className="text-sm text-gray-900">{booking.customer.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{t('detail.address')}</p>
                  <p className="text-sm text-gray-900">{booking.customer.address}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Provider Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl border border-gray-200 p-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-purple-600" />
              {t('detail.providerInformation')}
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">{t('detail.serviceProvider')}</p>
                <p className="font-medium text-gray-900">{t('detail.assignedProvider')}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{t('detail.distance')}</p>
                  <p className="text-sm text-gray-900">{t('detail.milesAway', { distance: booking.distance })}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Service Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-admin-primary" />
            {t('serviceDetails')}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-500">{t('detail.serviceName')}</p>
              <p className="font-medium text-gray-900">{booking.service.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t('detail.category')}</p>
              <p className="font-medium text-gray-900">{booking.service.category}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t('detail.duration')}</p>
              <p className="font-medium text-gray-900">{booking.service.duration}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t('detail.scheduled')}</p>
              <p className="font-medium text-gray-900">
                {new Date(booking.date).toLocaleDateString()} at {booking.time}
              </p>
            </div>
          </div>
          {booking.service.description && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500">{t('detail.description')}</p>
              <p className="text-gray-700 mt-1">{booking.service.description}</p>
            </div>
          )}
        </motion.div>

        {/* Price Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-green-600" />
            {t('priceBreakdown')}
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-gray-600">
              <span>{t('detail.serviceFee')}</span>
              <span className="font-medium text-gray-900">${servicePrice.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between text-gray-600">
              <span>{t('detail.platformFee')}</span>
              <span className="font-medium text-gray-900">-${platformFee.toLocaleString()}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-900">
              <span>{t('detail.total')}</span>
              <span>${servicePrice.toLocaleString()}</span>
            </div>
          </div>
        </motion.div>

        {/* Commission Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Percent className="w-5 h-5 text-indigo-600" />
            {t('commissionBreakdown')}
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-red-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">{t('detail.platform')}</p>
              <p className="text-2xl font-bold text-admin-primary">{platformCommission}%</p>
              <p className="text-sm text-gray-500 mt-1">${Math.round(servicePrice * platformCommission / 100)}</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">{t('detail.partner')}</p>
              <p className="text-2xl font-bold text-orange-600">{partnerCommission}%</p>
              <p className="text-sm text-gray-500 mt-1">${Math.round(servicePrice * partnerCommission / 100)}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">{t('detail.provider')}</p>
              <p className="text-2xl font-bold text-green-600">{providerShare}%</p>
              <p className="text-sm text-gray-500 mt-1">${Math.round(servicePrice * providerShare / 100)}</p>
            </div>
          </div>
        </motion.div>

        {/* Status Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-600" />
            {t('statusTimeline')}
          </h2>

          {booking.status === 'cancelled' ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{t('detail.bookingCreated')}</p>
                  <p className="text-sm text-gray-500">{new Date(booking.createdAt).toLocaleString()}</p>
                </div>
              </div>
              <div className="ml-4 border-l-2 border-gray-200 h-6" />
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <XCircle className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{t('detail.bookingCancelled')}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              {statusTimeline.map((step, idx) => {
                const isCompleted = idx <= currentTimelineIdx;
                const isCurrent = idx === currentTimelineIdx;

                return (
                  <div key={step.status} className="flex-1 flex flex-col items-center relative">
                    {idx > 0 && (
                      <div className={`absolute top-4 right-1/2 w-full h-0.5 ${
                        idx <= currentTimelineIdx ? 'bg-admin-primary' : 'bg-gray-200'
                      }`} />
                    )}
                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${
                      isCompleted
                        ? 'bg-admin-primary text-white'
                        : 'bg-gray-200 text-gray-400'
                    } ${isCurrent ? 'ring-4 ring-admin-primary/20' : ''}`}>
                      {isCompleted ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Clock className="w-4 h-4" />
                      )}
                    </div>
                    <p className={`text-xs mt-2 font-medium text-center ${
                      isCompleted ? 'text-admin-primary' : 'text-gray-400'
                    }`}>
                      {step.label}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Notes */}
        {booking.notes && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
          >
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-yellow-900 mb-1">{t('detail.bookingNotes')}</p>
                <p className="text-sm text-yellow-800">{booking.notes}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('detail.actions')}</h2>
          <div className="flex items-center gap-3 flex-wrap">
            {['pending', 'confirmed', 'in_progress'].includes(booking.status) && (
              <button className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                <XCircle className="w-4 h-4" />
                {t('cancelBooking')}
              </button>
            )}
            {booking.status === 'completed' && (
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <RefreshCw className="w-4 h-4" />
                {t('detail.issueRefund')}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
