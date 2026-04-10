'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  CalendarCheck,
  Search,
  ChevronDown,
  CheckCircle,
  Clock,
  XCircle,
  PlayCircle,
  AlertTriangle,
  Download,
  DollarSign,
  TrendingUp,
  Users
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockProviderBookings, BookingProvider } from '@/lib/mockData';
import type { BookingStatus } from '@/lib/mockData';

export default function BookingsPage() {
  const router = useRouter();
  const t = useTranslations('bookings');
  const tc = useTranslations('common');

  const statusConfig: Record<BookingStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
    pending: { label: t('status.pending'), color: 'text-yellow-700', bg: 'bg-yellow-100', icon: <Clock className="w-3.5 h-3.5" /> },
    confirmed: { label: t('status.confirmed'), color: 'text-blue-700', bg: 'bg-blue-100', icon: <CheckCircle className="w-3.5 h-3.5" /> },
    in_progress: { label: t('status.in_progress'), color: 'text-purple-700', bg: 'bg-purple-100', icon: <PlayCircle className="w-3.5 h-3.5" /> },
    completed: { label: t('status.completed'), color: 'text-green-700', bg: 'bg-green-100', icon: <CheckCircle className="w-3.5 h-3.5" /> },
    cancelled: { label: t('status.cancelled'), color: 'text-red-700', bg: 'bg-red-100', icon: <XCircle className="w-3.5 h-3.5" /> }
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');

  // Derive unique service categories from bookings
  const serviceCategories = useMemo(() => {
    const categories = new Set(mockProviderBookings.map(b => b.service.category));
    return Array.from(categories);
  }, []);

  const filteredBookings = useMemo(() => {
    let bookings = [...mockProviderBookings];

    if (statusFilter !== 'all') {
      bookings = bookings.filter(b => b.status === statusFilter);
    }

    if (serviceFilter !== 'all') {
      bookings = bookings.filter(b => b.service.category === serviceFilter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      bookings = bookings.filter(b =>
        b.customer.name.toLowerCase().includes(query) ||
        b.service.name.toLowerCase().includes(query) ||
        b.id.toLowerCase().includes(query)
      );
    }

    return bookings;
  }, [statusFilter, serviceFilter, searchQuery]);

  const stats = {
    total: mockProviderBookings.length,
    active: mockProviderBookings.filter(b => b.status === 'confirmed' || b.status === 'in_progress').length,
    completed: mockProviderBookings.filter(b => b.status === 'completed').length,
    revenue: mockProviderBookings.filter(b => b.status === 'completed').reduce((sum, b) => sum + b.totalAmount, 0)
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
            <p className="text-gray-600">{t('subtitle')}</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            {tc('export')}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: t('stats.totalBookings'), value: stats.total, icon: CalendarCheck, color: 'text-gray-900', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
            { label: t('stats.active'), value: stats.active, icon: TrendingUp, color: 'text-purple-600', iconBg: 'bg-purple-100', iconColor: 'text-purple-600' },
            { label: t('stats.completed'), value: stats.completed, icon: CheckCircle, color: 'text-green-600', iconBg: 'bg-green-100', iconColor: 'text-green-600' },
            { label: t('stats.revenue'), value: `$${stats.revenue.toLocaleString()}`, icon: DollarSign, color: 'text-admin-primary', iconBg: 'bg-red-100', iconColor: 'text-admin-primary' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl border border-gray-200 p-4"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 ${stat.iconBg} rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
              </div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
            />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as BookingStatus | 'all')}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
            >
              <option value="all">{t('filters.allStatus')}</option>
              <option value="pending">{t('status.pending')}</option>
              <option value="confirmed">{t('status.confirmed')}</option>
              <option value="in_progress">{t('status.in_progress')}</option>
              <option value="completed">{t('status.completed')}</option>
              <option value="cancelled">{t('status.cancelled')}</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
            >
              <option value="all">{t('filters.allServices')}</option>
              {serviceCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.bookingId')}</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.customer')}</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.service')}</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.date')}</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.status')}</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.amount')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredBookings.map((booking, index) => {
                  const status = statusConfig[booking.status];
                  return (
                    <motion.tr
                      key={booking.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.03 }}
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => router.push(`/bookings/${booking.id}`)}
                    >
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">{booking.id}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={booking.customer.avatar}
                            alt={booking.customer.name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div>
                            <p className="text-gray-900 font-medium">{booking.customer.name}</p>
                            <p className="text-sm text-gray-500">{booking.customer.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-gray-900">{booking.service.name}</p>
                        <p className="text-sm text-gray-500">{booking.service.category}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-gray-900">{new Date(booking.date).toLocaleDateString()}</p>
                        <p className="text-sm text-gray-500">{booking.time}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                          {status.icon}
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <p className="font-semibold text-gray-900">${booking.totalAmount.toLocaleString()}</p>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredBookings.length === 0 && (
            <div className="text-center py-12">
              <CalendarCheck className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">{t('noBookings')}</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
