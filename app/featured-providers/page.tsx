'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  Award,
  Search,
  ChevronDown,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  Star,
  MapPin,
  Calendar,
  DollarSign,
  TrendingUp,
  MoreVertical,
  MessageSquare,
  Timer
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

// Types
type RequestStatus = 'pending' | 'approved' | 'rejected';
type FeaturedStatus = 'active' | 'expiring_soon' | 'expired';

interface FeaturedRequest {
  id: string;
  provider: {
    name: string;
    avatar: string;
    zone: string;
    rating: number;
    reviewCount: number;
    currentPlan: string;
  };
  requestedDuration: number; // months
  feeAmount: number;
  requestDate: string;
  reason: string;
  status: RequestStatus;
}

interface FeaturedProvider {
  id: string;
  name: string;
  avatar: string;
  zone: string;
  startDate: string;
  endDate: string;
  feePaid: number;
  status: FeaturedStatus;
}

// Mock data - 3 pending requests
const mockPendingRequests: FeaturedRequest[] = [
  {
    id: 'req-1',
    provider: {
      name: 'Elite Pool Builders',
      avatar: 'https://ui-avatars.com/api/?name=Elite+Pool&background=3b82f6&color=fff',
      zone: 'Miami-Dade South',
      rating: 4.9,
      reviewCount: 127,
      currentPlan: 'Professional'
    },
    requestedDuration: 6,
    feeAmount: 2400,
    requestDate: '2026-02-25',
    reason: 'We want to increase visibility in our zone and attract more high-value construction leads. Our recent projects showcase premium quality.',
    status: 'pending'
  },
  {
    id: 'req-2',
    provider: {
      name: 'Crystal Clear Pools',
      avatar: 'https://ui-avatars.com/api/?name=Crystal+Clear&background=10b981&color=fff',
      zone: 'Palm Beach North',
      rating: 4.7,
      reviewCount: 89,
      currentPlan: 'Standard'
    },
    requestedDuration: 3,
    feeAmount: 900,
    requestDate: '2026-02-23',
    reason: 'Looking to grow our customer base in the Palm Beach area. Featured placement would help us compete with established providers.',
    status: 'pending'
  },
  {
    id: 'req-3',
    provider: {
      name: 'AquaTech Pool Masters',
      avatar: 'https://ui-avatars.com/api/?name=AquaTech&background=8b5cf6&color=fff',
      zone: 'Broward Central',
      rating: 4.5,
      reviewCount: 64,
      currentPlan: 'Professional'
    },
    requestedDuration: 12,
    feeAmount: 3600,
    requestDate: '2026-02-20',
    reason: 'Annual featured listing to maintain consistent visibility. We have been a top-performing provider for 3 consecutive quarters.',
    status: 'pending'
  }
];

// Mock data - 5 currently featured providers
const mockFeaturedProviders: FeaturedProvider[] = [
  {
    id: 'fp-1',
    name: 'Sunshine Pool Co.',
    avatar: 'https://ui-avatars.com/api/?name=Sunshine+Pool&background=f59e0b&color=fff',
    zone: 'Miami-Dade North',
    startDate: '2025-12-01',
    endDate: '2026-06-01',
    feePaid: 2400,
    status: 'active'
  },
  {
    id: 'fp-2',
    name: 'Blue Lagoon Pools',
    avatar: 'https://ui-avatars.com/api/?name=Blue+Lagoon&background=06b6d4&color=fff',
    zone: 'Palm Beach South',
    startDate: '2025-11-15',
    endDate: '2026-03-15',
    feePaid: 1200,
    status: 'expiring_soon'
  },
  {
    id: 'fp-3',
    name: 'Premier Aquatics',
    avatar: 'https://ui-avatars.com/api/?name=Premier+Aquatics&background=6366f1&color=fff',
    zone: 'Broward East',
    startDate: '2026-01-01',
    endDate: '2026-07-01',
    feePaid: 2400,
    status: 'active'
  },
  {
    id: 'fp-4',
    name: 'Florida Pool Pros',
    avatar: 'https://ui-avatars.com/api/?name=Florida+Pool&background=ec4899&color=fff',
    zone: 'Miami-Dade South',
    startDate: '2025-09-01',
    endDate: '2026-02-28',
    feePaid: 2400,
    status: 'expired'
  },
  {
    id: 'fp-5',
    name: 'TropicWater Pools',
    avatar: 'https://ui-avatars.com/api/?name=TropicWater&background=14b8a6&color=fff',
    zone: 'Broward Central',
    startDate: '2026-02-01',
    endDate: '2027-02-01',
    feePaid: 3600,
    status: 'active'
  }
];

const featuredStatusConfig: Record<FeaturedStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  active: { label: 'Active', color: 'text-green-700', bg: 'bg-green-100', icon: <CheckCircle className="w-3.5 h-3.5" /> },
  expiring_soon: { label: 'Expiring Soon', color: 'text-yellow-700', bg: 'bg-yellow-100', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
  expired: { label: 'Expired', color: 'text-red-700', bg: 'bg-red-100', icon: <XCircle className="w-3.5 h-3.5" /> }
};

type FilterStatus = 'all' | 'pending' | 'approved' | 'rejected' | 'expired';

export default function FeaturedProvidersPage() {
  const t = useTranslations('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [zoneFilter, setZoneFilter] = useState('all');

  // Derive unique zones
  const allZones = useMemo(() => {
    const zones = new Set([
      ...mockPendingRequests.map(r => r.provider.zone),
      ...mockFeaturedProviders.map(p => p.zone)
    ]);
    return Array.from(zones);
  }, []);

  // Filter featured providers
  const filteredFeatured = useMemo(() => {
    let providers = [...mockFeaturedProviders];

    if (statusFilter === 'expired') {
      providers = providers.filter(p => p.status === 'expired');
    } else if (statusFilter === 'approved') {
      providers = providers.filter(p => p.status === 'active' || p.status === 'expiring_soon');
    } else if (statusFilter !== 'all' && statusFilter !== 'pending' && statusFilter !== 'rejected') {
      // no additional filter
    }

    if (zoneFilter !== 'all') {
      providers = providers.filter(p => p.zone === zoneFilter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      providers = providers.filter(p => p.name.toLowerCase().includes(query) || p.zone.toLowerCase().includes(query));
    }

    return providers;
  }, [statusFilter, zoneFilter, searchQuery]);

  // Filter pending requests
  const filteredRequests = useMemo(() => {
    let requests = [...mockPendingRequests];

    if (statusFilter !== 'all' && statusFilter !== 'approved' && statusFilter !== 'expired') {
      requests = requests.filter(r => r.status === statusFilter);
    }

    if (zoneFilter !== 'all') {
      requests = requests.filter(r => r.provider.zone === zoneFilter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      requests = requests.filter(r =>
        r.provider.name.toLowerCase().includes(query) ||
        r.provider.zone.toLowerCase().includes(query)
      );
    }

    return requests;
  }, [statusFilter, zoneFilter, searchQuery]);

  // Stats
  const stats = {
    totalFeatured: mockFeaturedProviders.filter(p => p.status === 'active' || p.status === 'expiring_soon').length + mockPendingRequests.filter(r => r.status === 'approved').length,
    pendingRequests: mockPendingRequests.filter(r => r.status === 'pending').length,
    approvedThisMonth: 4,
    revenueFromFeatured: mockFeaturedProviders.reduce((sum, p) => sum + p.feePaid, 0)
  };

  const showPending = statusFilter === 'all' || statusFilter === 'pending';
  const showFeatured = statusFilter === 'all' || statusFilter === 'approved' || statusFilter === 'expired';

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
            <p className="text-gray-600">{t('subtitle')}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: t('stats.totalFeatured'), value: stats.totalFeatured, icon: Award, color: 'text-gray-900', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
            { label: t('stats.pendingRequests'), value: stats.pendingRequests, icon: Clock, color: 'text-yellow-600', iconBg: 'bg-yellow-100', iconColor: 'text-yellow-600' },
            { label: t('stats.approvedThisMonth'), value: stats.approvedThisMonth, icon: TrendingUp, color: 'text-green-600', iconBg: 'bg-green-100', iconColor: 'text-green-600' },
            { label: t('stats.revenueFromFeatured'), value: `$${stats.revenueFromFeatured.toLocaleString()}`, icon: DollarSign, color: 'text-admin-primary', iconBg: 'bg-red-100', iconColor: 'text-admin-primary' }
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
              onChange={(e) => setStatusFilter(e.target.value as FilterStatus)}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
            >
              <option value="all">{t('filters.allStatus')}</option>
              <option value="pending">{t('filters.pending')}</option>
              <option value="approved">{t('filters.approved')}</option>
              <option value="rejected">{t('filters.rejected')}</option>
              <option value="expired">{t('filters.expired')}</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
            >
              <option value="all">{t('filters.allZones')}</option>
              {allZones.map(zone => (
                <option key={zone} value={zone}>{zone}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Pending Requests */}
        {showPending && filteredRequests.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-yellow-600" />
              {t('pendingRequests')}
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">
                {filteredRequests.length}
              </span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredRequests.map((request, index) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl border border-gray-200 p-5"
                >
                  {/* Provider header */}
                  <div className="flex items-start gap-3 mb-4">
                    <img
                      src={request.provider.avatar}
                      alt={request.provider.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{request.provider.name}</p>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <MapPin className="w-3.5 h-3.5" />
                        {request.provider.zone}
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                          <span className="text-sm font-medium text-gray-700">{request.provider.rating}</span>
                          <span className="text-xs text-gray-400">({request.provider.reviewCount})</span>
                        </div>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                          {request.provider.currentPlan}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Request details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">{t('requestedDuration')}</span>
                      <span className="font-medium text-gray-900 flex items-center gap-1">
                        <Timer className="w-3.5 h-3.5" />
                        {request.requestedDuration} {t('months')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">{t('feeAmount')}</span>
                      <span className="font-semibold text-admin-primary">${request.feeAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">{t('requestDate')}</span>
                      <span className="text-gray-700">{new Date(request.requestDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Reason */}
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">{t('reasonNotes')}</p>
                    <p className="text-sm text-gray-700 line-clamp-2">{request.reason}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button className="flex-1 px-3 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-1.5">
                      <CheckCircle className="w-4 h-4" />
                      {t('actions.approve')}
                    </button>
                    <button className="flex-1 px-3 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-1.5">
                      <XCircle className="w-4 h-4" />
                      {t('actions.reject')}
                    </button>
                    <button className="px-3 py-2 border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5">
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Currently Featured */}
        {showFeatured && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-admin-primary" />
              {t('currentlyFeatured')}
            </h2>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.provider')}</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.zone')}</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.startDate')}</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.endDate')}</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.feePaid')}</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.status')}</th>
                      <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.actions')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredFeatured.map((provider, index) => {
                      const status = featuredStatusConfig[provider.status];
                      return (
                        <motion.tr
                          key={provider.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.03 }}
                          className="hover:bg-gray-50"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={provider.avatar}
                                alt={provider.name}
                                className="w-8 h-8 rounded-full object-cover"
                              />
                              <p className="font-medium text-gray-900">{provider.name}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <MapPin className="w-4 h-4" />
                              {provider.zone}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {new Date(provider.startDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {new Date(provider.endDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4">
                            <span className="font-semibold text-gray-900">${provider.feePaid.toLocaleString()}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                              {status.icon}
                              {status.label}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {provider.status !== 'expired' ? (
                                <>
                                  <button className="px-3 py-1.5 text-xs font-medium text-admin-primary border border-admin-primary rounded-lg hover:bg-admin-primary hover:text-white transition-colors">
                                    {t('actions.extend')}
                                  </button>
                                  <button className="px-3 py-1.5 text-xs font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-600 hover:text-white transition-colors">
                                    {t('actions.remove')}
                                  </button>
                                </>
                              ) : (
                                <button className="px-3 py-1.5 text-xs font-medium text-admin-primary border border-admin-primary rounded-lg hover:bg-admin-primary hover:text-white transition-colors">
                                  {t('actions.renew')}
                                </button>
                              )}
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredFeatured.length === 0 && (
                <div className="text-center py-12">
                  <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">{t('noFeatured')}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
