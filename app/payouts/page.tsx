'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  Wallet,
  Search,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  Download,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Play,
  Pause,
  Eye,
  CreditCard,
  Building2,
  Landmark,
  RefreshCw,
  X
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

// --- Types ---

type PayoutStatus = 'pending' | 'processing' | 'completed' | 'failed';
type RecipientType = 'provider' | 'partner';
type PayoutMethod = 'bank' | 'paypal' | 'stripe';
type DateRange = 'today' | 'week' | 'month' | 'quarter' | 'all';

interface PayoutEntry {
  id: string;
  recipient: string;
  type: RecipientType;
  amount: number;
  commissionEarned: number;
  platformFee: number;
  partnerCommission: number;
  netPayout: number;
  status: PayoutStatus;
  method: PayoutMethod;
  date: string;
  transactionId: string | null;
}

// --- Mock Data ---

const mockPayouts: PayoutEntry[] = [
  {
    id: 'PAY-001',
    recipient: 'Pierre Dupont',
    type: 'provider',
    amount: 4250.00,
    commissionEarned: 212.50,
    platformFee: 212.50,
    partnerCommission: 0,
    netPayout: 4037.50,
    status: 'pending',
    method: 'bank',
    date: '2026-02-28',
    transactionId: null,
  },
  {
    id: 'PAY-002',
    recipient: 'AquaPartners SL',
    type: 'partner',
    amount: 8720.00,
    commissionEarned: 872.00,
    platformFee: 436.00,
    partnerCommission: 872.00,
    netPayout: 7412.00,
    status: 'pending',
    method: 'stripe',
    date: '2026-02-28',
    transactionId: null,
  },
  {
    id: 'PAY-003',
    recipient: 'Marco Rossi',
    type: 'provider',
    amount: 3180.00,
    commissionEarned: 159.00,
    platformFee: 159.00,
    partnerCommission: 318.00,
    netPayout: 2703.00,
    status: 'processing',
    method: 'paypal',
    date: '2026-02-27',
    transactionId: 'TXN-8827361',
  },
  {
    id: 'PAY-004',
    recipient: 'Sofia Garcia',
    type: 'provider',
    amount: 5640.00,
    commissionEarned: 282.00,
    platformFee: 282.00,
    partnerCommission: 0,
    netPayout: 5358.00,
    status: 'completed',
    method: 'bank',
    date: '2026-02-25',
    transactionId: 'TXN-9934521',
  },
  {
    id: 'PAY-005',
    recipient: 'PoolCare France',
    type: 'partner',
    amount: 12450.00,
    commissionEarned: 1245.00,
    platformFee: 622.50,
    partnerCommission: 1245.00,
    netPayout: 10582.50,
    status: 'completed',
    method: 'stripe',
    date: '2026-02-24',
    transactionId: 'TXN-7781234',
  },
  {
    id: 'PAY-006',
    recipient: 'Hans Mueller',
    type: 'provider',
    amount: 2890.00,
    commissionEarned: 144.50,
    platformFee: 144.50,
    partnerCommission: 289.00,
    netPayout: 2456.50,
    status: 'failed',
    method: 'bank',
    date: '2026-02-23',
    transactionId: null,
  },
  {
    id: 'PAY-007',
    recipient: 'Jan de Vries',
    type: 'provider',
    amount: 1950.00,
    commissionEarned: 97.50,
    platformFee: 97.50,
    partnerCommission: 0,
    netPayout: 1852.50,
    status: 'pending',
    method: 'paypal',
    date: '2026-02-28',
    transactionId: null,
  },
  {
    id: 'PAY-008',
    recipient: 'Barcelona Pools SA',
    type: 'partner',
    amount: 6380.00,
    commissionEarned: 638.00,
    platformFee: 319.00,
    partnerCommission: 638.00,
    netPayout: 5423.00,
    status: 'completed',
    method: 'bank',
    date: '2026-02-22',
    transactionId: 'TXN-5548890',
  },
  {
    id: 'PAY-009',
    recipient: 'Carlos Silva',
    type: 'provider',
    amount: 3420.00,
    commissionEarned: 171.00,
    platformFee: 171.00,
    partnerCommission: 342.00,
    netPayout: 2907.00,
    status: 'processing',
    method: 'stripe',
    date: '2026-02-27',
    transactionId: 'TXN-6671122',
  },
  {
    id: 'PAY-010',
    recipient: 'Emma Laurent',
    type: 'provider',
    amount: 4780.00,
    commissionEarned: 239.00,
    platformFee: 239.00,
    partnerCommission: 0,
    netPayout: 4541.00,
    status: 'failed',
    method: 'paypal',
    date: '2026-02-21',
    transactionId: null,
  },
];

// --- Status Config ---

const statusConfig: Record<PayoutStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  pending: { label: 'Pending', color: 'text-yellow-700', bg: 'bg-yellow-100', icon: <Clock className="w-3.5 h-3.5" /> },
  processing: { label: 'Processing', color: 'text-blue-700', bg: 'bg-blue-100', icon: <RefreshCw className="w-3.5 h-3.5" /> },
  completed: { label: 'Completed', color: 'text-green-700', bg: 'bg-green-100', icon: <CheckCircle className="w-3.5 h-3.5" /> },
  failed: { label: 'Failed', color: 'text-red-700', bg: 'bg-red-100', icon: <XCircle className="w-3.5 h-3.5" /> },
};

const methodConfig: Record<PayoutMethod, { label: string; icon: React.ReactNode }> = {
  bank: { label: 'Bank Transfer', icon: <Landmark className="w-4 h-4 text-gray-500" /> },
  paypal: { label: 'PayPal', icon: <CreditCard className="w-4 h-4 text-blue-500" /> },
  stripe: { label: 'Stripe', icon: <CreditCard className="w-4 h-4 text-purple-500" /> },
};

export default function PayoutsPage() {
  const t = useTranslations('payouts');

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<RecipientType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<PayoutStatus | 'all'>('all');
  const [dateRange, setDateRange] = useState<DateRange>('all');
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'pending' | 'history'>('pending');

  // Compute stats
  const stats = useMemo(() => {
    const totalPayouts = mockPayouts.reduce((sum, p) => sum + p.amount, 0);
    const pendingAmount = mockPayouts
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + p.netPayout, 0);
    const processedThisMonth = mockPayouts
      .filter(p => p.status === 'completed' && p.date.startsWith('2026-02'))
      .reduce((sum, p) => sum + p.netPayout, 0);
    const failedPayouts = mockPayouts.filter(p => p.status === 'failed').length;

    return { totalPayouts, pendingAmount, processedThisMonth, failedPayouts };
  }, []);

  // Filter for date range
  const filterByDate = (date: string) => {
    if (dateRange === 'all') return true;
    const d = new Date(date);
    const now = new Date('2026-02-28');
    switch (dateRange) {
      case 'today':
        return d.toDateString() === now.toDateString();
      case 'week': {
        const weekAgo = new Date(now);
        weekAgo.setDate(weekAgo.getDate() - 7);
        return d >= weekAgo;
      }
      case 'month': {
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      }
      case 'quarter': {
        const quarterStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
        return d >= quarterStart;
      }
      default:
        return true;
    }
  };

  // Pending payouts (pending + processing)
  const pendingPayouts = useMemo(() => {
    let payouts = mockPayouts.filter(p => p.status === 'pending' || p.status === 'processing');

    if (typeFilter !== 'all') {
      payouts = payouts.filter(p => p.type === typeFilter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      payouts = payouts.filter(p =>
        p.recipient.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query)
      );
    }

    payouts = payouts.filter(p => filterByDate(p.date));

    return payouts;
  }, [typeFilter, searchQuery, dateRange]);

  // History payouts (all statuses, filtered)
  const historyPayouts = useMemo(() => {
    let payouts = [...mockPayouts];

    if (typeFilter !== 'all') {
      payouts = payouts.filter(p => p.type === typeFilter);
    }

    if (statusFilter !== 'all') {
      payouts = payouts.filter(p => p.status === statusFilter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      payouts = payouts.filter(p =>
        p.recipient.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query) ||
        (p.transactionId && p.transactionId.toLowerCase().includes(query))
      );
    }

    payouts = payouts.filter(p => filterByDate(p.date));

    return payouts;
  }, [typeFilter, statusFilter, searchQuery, dateRange]);

  const handleProcess = (id: string) => {
    alert(`Processing payout ${id}...`);
  };

  const handleHold = (id: string) => {
    alert(`Placing payout ${id} on hold.`);
  };

  const toggleExpand = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const statsCards = [
    {
      label: t('stats.totalPayouts'),
      value: `$${stats.totalPayouts.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: 'text-gray-900',
      iconBg: 'bg-admin-primary/10',
      iconColor: 'text-admin-primary',
      change: '+12.3%',
      trend: 'up' as const,
    },
    {
      label: t('stats.pendingAmount'),
      value: `$${stats.pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      icon: Clock,
      color: 'text-yellow-600',
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
      change: '4 payouts',
      trend: 'neutral' as const,
    },
    {
      label: t('stats.processedThisMonth'),
      value: `$${stats.processedThisMonth.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      icon: CheckCircle,
      color: 'text-green-600',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      change: '+8.7%',
      trend: 'up' as const,
    },
    {
      label: t('stats.failedPayouts'),
      value: stats.failedPayouts.toString(),
      icon: XCircle,
      color: 'text-red-600',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      change: '-2 vs last month',
      trend: 'down' as const,
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
            <p className="text-gray-600">{t('subtitle')}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => alert('Processing all pending payouts...')}
              className="flex items-center gap-2 px-4 py-2 bg-admin-primary text-white rounded-lg hover:bg-admin-primary/90 transition-colors"
            >
              <Play className="w-4 h-4" />
              {t('processAllPending')}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              {t('exportCsv')}
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {statsCards.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl border border-gray-200 p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-10 h-10 ${stat.iconBg} rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
                {stat.trend !== 'neutral' && (
                  <span className={`flex items-center gap-1 text-xs font-medium ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.trend === 'up' ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                    {stat.change}
                  </span>
                )}
                {stat.trend === 'neutral' && (
                  <span className="text-xs font-medium text-yellow-600">{stat.change}</span>
                )}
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
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as RecipientType | 'all')}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
            >
              <option value="all">{t('filters.allTypes')}</option>
              <option value="provider">{t('filters.provider')}</option>
              <option value="partner">{t('filters.partner')}</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as PayoutStatus | 'all')}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
            >
              <option value="all">{t('filters.allStatuses')}</option>
              <option value="pending">{t('filters.pending')}</option>
              <option value="processing">{t('filters.processing')}</option>
              <option value="completed">{t('filters.completed')}</option>
              <option value="failed">{t('filters.failed')}</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as DateRange)}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
            >
              <option value="all">{t('filters.allTime')}</option>
              <option value="today">{t('filters.today')}</option>
              <option value="week">{t('filters.thisWeek')}</option>
              <option value="month">{t('filters.thisMonth')}</option>
              <option value="quarter">{t('filters.thisQuarter')}</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg mb-6 w-fit">
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'pending'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {t('tabs.pendingPayouts')}
            <span className="ml-2 px-1.5 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded-full">
              {pendingPayouts.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'history'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {t('tabs.payoutHistory')}
          </button>
        </div>

        {/* Pending Payouts Table */}
        {activeTab === 'pending' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.recipient')}</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.type')}</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.amount')}</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.commission')}</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.status')}</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.date')}</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {pendingPayouts.map((payout, index) => {
                    const status = statusConfig[payout.status];
                    const isExpanded = expandedRow === payout.id;
                    return (
                      <motion.tbody
                        key={payout.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.03 }}
                      >
                        <tr className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="font-medium text-gray-900">{payout.recipient}</p>
                            <p className="text-xs text-gray-500">{payout.id}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                              payout.type === 'provider'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-purple-100 text-purple-700'
                            }`}>
                              {payout.type === 'provider' ? <Building2 className="w-3 h-3" /> : <Wallet className="w-3 h-3" />}
                              {payout.type === 'provider' ? t('types.provider') : t('types.partner')}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <p className="font-semibold text-gray-900">${payout.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <p className="text-sm text-green-600 font-medium">${payout.commissionEarned.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                              {status.icon}
                              {status.label}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-600">{new Date(payout.date).toLocaleDateString()}</p>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {payout.status === 'pending' && (
                                <>
                                  <button
                                    onClick={() => handleProcess(payout.id)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors"
                                  >
                                    <Play className="w-3 h-3" />
                                    {t('actions.process')}
                                  </button>
                                  <button
                                    onClick={() => handleHold(payout.id)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-yellow-500 text-white text-xs font-medium rounded-lg hover:bg-yellow-600 transition-colors"
                                  >
                                    <Pause className="w-3 h-3" />
                                    {t('actions.hold')}
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() => toggleExpand(payout.id)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 border border-gray-200 text-gray-600 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors"
                              >
                                <Eye className="w-3 h-3" />
                                {t('actions.view')}
                                {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                              </button>
                            </div>
                          </td>
                        </tr>
                        {/* Expanded Detail Row */}
                        <AnimatePresence>
                          {isExpanded && (
                            <tr>
                              <td colSpan={7} className="px-6 py-0">
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div className="py-4 px-4 bg-gray-50 rounded-lg my-2">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-3">{t('breakdown.title')}</h4>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                      <div>
                                        <p className="text-xs text-gray-500">{t('breakdown.grossAmount')}</p>
                                        <p className="text-sm font-semibold text-gray-900">${payout.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                                      </div>
                                      <div>
                                        <p className="text-xs text-gray-500">{t('breakdown.platformFee')}</p>
                                        <p className="text-sm font-semibold text-red-600">-${payout.platformFee.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                                      </div>
                                      <div>
                                        <p className="text-xs text-gray-500">{t('breakdown.partnerCommission')}</p>
                                        <p className="text-sm font-semibold text-purple-600">
                                          {payout.partnerCommission > 0
                                            ? `-$${payout.partnerCommission.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
                                            : 'N/A'
                                          }
                                        </p>
                                      </div>
                                      <div>
                                        <p className="text-xs text-gray-500">{t('breakdown.netPayout')}</p>
                                        <p className="text-sm font-bold text-green-600">${payout.netPayout.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                                      </div>
                                    </div>
                                    {/* Visual bar */}
                                    <div className="mt-3 h-2 flex rounded-full overflow-hidden">
                                      <div
                                        className="bg-green-500"
                                        style={{ width: `${(payout.netPayout / payout.amount) * 100}%` }}
                                        title={`Net Payout: ${((payout.netPayout / payout.amount) * 100).toFixed(1)}%`}
                                      />
                                      <div
                                        className="bg-red-400"
                                        style={{ width: `${(payout.platformFee / payout.amount) * 100}%` }}
                                        title={`Platform Fee: ${((payout.platformFee / payout.amount) * 100).toFixed(1)}%`}
                                      />
                                      {payout.partnerCommission > 0 && (
                                        <div
                                          className="bg-purple-400"
                                          style={{ width: `${(payout.partnerCommission / payout.amount) * 100}%` }}
                                          title={`Partner Commission: ${((payout.partnerCommission / payout.amount) * 100).toFixed(1)}%`}
                                        />
                                      )}
                                    </div>
                                    <div className="flex items-center gap-4 mt-2">
                                      <div className="flex items-center gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded bg-green-500" />
                                        <span className="text-xs text-gray-500">{t('breakdown.netPayout')}</span>
                                      </div>
                                      <div className="flex items-center gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded bg-red-400" />
                                        <span className="text-xs text-gray-500">{t('breakdown.platformFee')} (5%)</span>
                                      </div>
                                      {payout.partnerCommission > 0 && (
                                        <div className="flex items-center gap-1.5">
                                          <div className="w-2.5 h-2.5 rounded bg-purple-400" />
                                          <span className="text-xs text-gray-500">{t('breakdown.partnerCommission')} (10%)</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </motion.div>
                              </td>
                            </tr>
                          )}
                        </AnimatePresence>
                      </motion.tbody>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {pendingPayouts.length === 0 && (
              <div className="text-center py-12">
                <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">{t('noPendingPayouts')}</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Payout History Table */}
        {activeTab === 'history' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.id')}</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.recipient')}</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.type')}</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.amount')}</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.method')}</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.status')}</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.date')}</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.transactionId')}</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('table.actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {historyPayouts.map((payout, index) => {
                    const status = statusConfig[payout.status];
                    const method = methodConfig[payout.method];
                    const isExpanded = expandedRow === payout.id;
                    return (
                      <motion.tbody
                        key={payout.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.03 }}
                      >
                        <tr className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="text-sm font-mono text-gray-900">{payout.id}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-medium text-gray-900">{payout.recipient}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                              payout.type === 'provider'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-purple-100 text-purple-700'
                            }`}>
                              {payout.type === 'provider' ? t('types.provider') : t('types.partner')}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <p className="font-semibold text-gray-900">${payout.netPayout.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              {method.icon}
                              <span className="text-sm text-gray-600">{method.label}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                              {status.icon}
                              {status.label}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-600">{new Date(payout.date).toLocaleDateString()}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-mono text-gray-500">{payout.transactionId || '--'}</p>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => toggleExpand(payout.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 border border-gray-200 text-gray-600 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              <Eye className="w-3 h-3" />
                              {t('actions.view')}
                              {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                            </button>
                          </td>
                        </tr>
                        {/* Expanded Detail Row */}
                        <AnimatePresence>
                          {isExpanded && (
                            <tr>
                              <td colSpan={9} className="px-6 py-0">
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div className="py-4 px-4 bg-gray-50 rounded-lg my-2">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-3">{t('breakdown.title')}</h4>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                      <div>
                                        <p className="text-xs text-gray-500">{t('breakdown.grossAmount')}</p>
                                        <p className="text-sm font-semibold text-gray-900">${payout.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                                      </div>
                                      <div>
                                        <p className="text-xs text-gray-500">{t('breakdown.platformFee')}</p>
                                        <p className="text-sm font-semibold text-red-600">-${payout.platformFee.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                                      </div>
                                      <div>
                                        <p className="text-xs text-gray-500">{t('breakdown.partnerCommission')}</p>
                                        <p className="text-sm font-semibold text-purple-600">
                                          {payout.partnerCommission > 0
                                            ? `-$${payout.partnerCommission.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
                                            : 'N/A'
                                          }
                                        </p>
                                      </div>
                                      <div>
                                        <p className="text-xs text-gray-500">{t('breakdown.netPayout')}</p>
                                        <p className="text-sm font-bold text-green-600">${payout.netPayout.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                                      </div>
                                    </div>
                                    {/* Visual bar */}
                                    <div className="mt-3 h-2 flex rounded-full overflow-hidden">
                                      <div
                                        className="bg-green-500"
                                        style={{ width: `${(payout.netPayout / payout.amount) * 100}%` }}
                                      />
                                      <div
                                        className="bg-red-400"
                                        style={{ width: `${(payout.platformFee / payout.amount) * 100}%` }}
                                      />
                                      {payout.partnerCommission > 0 && (
                                        <div
                                          className="bg-purple-400"
                                          style={{ width: `${(payout.partnerCommission / payout.amount) * 100}%` }}
                                        />
                                      )}
                                    </div>
                                    <div className="flex items-center gap-4 mt-2">
                                      <div className="flex items-center gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded bg-green-500" />
                                        <span className="text-xs text-gray-500">{t('breakdown.netPayout')}</span>
                                      </div>
                                      <div className="flex items-center gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded bg-red-400" />
                                        <span className="text-xs text-gray-500">{t('breakdown.platformFee')} (5%)</span>
                                      </div>
                                      {payout.partnerCommission > 0 && (
                                        <div className="flex items-center gap-1.5">
                                          <div className="w-2.5 h-2.5 rounded bg-purple-400" />
                                          <span className="text-xs text-gray-500">{t('breakdown.partnerCommission')} (10%)</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </motion.div>
                              </td>
                            </tr>
                          )}
                        </AnimatePresence>
                      </motion.tbody>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {historyPayouts.length === 0 && (
              <div className="text-center py-12">
                <Wallet className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">{t('noPayouts')}</p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
