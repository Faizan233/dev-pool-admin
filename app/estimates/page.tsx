'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Clock,
  CheckCircle,
  DollarSign,
  TrendingUp,
  Search,
  ChevronDown,
  ChevronRight,
  Download,
  AlertTriangle,
  XCircle,
  Wrench,
  Hammer,
  Droplets,
  Heart,
  MapPin,
  Mail,
  Phone,
  User
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockEstimates, mockQuoteRequests } from '@/lib/mockData';

// Add customer names to estimates for the admin view
const estimatesWithCustomers = mockEstimates.map((est, i) => ({
  ...est,
  customerName: ['John Doe', 'Sarah Miller', 'Robert Chen', 'Emily Watson', 'Michael Brown'][i] || 'Unknown',
  customerEmail: ['john@example.com', 'sarah@example.com', 'robert@example.com', 'emily@example.com', 'michael@example.com'][i] || '',
}));

const typeIcons: Record<string, React.ReactNode> = {
  maintenance: <Droplets className="w-4 h-4" />,
  construction: <Hammer className="w-4 h-4" />,
  repair: <Wrench className="w-4 h-4" />,
};

const typeColors: Record<string, { bg: string; text: string }> = {
  maintenance: { bg: 'bg-blue-100', text: 'text-blue-700' },
  construction: { bg: 'bg-purple-100', text: 'text-purple-700' },
  repair: { bg: 'bg-orange-100', text: 'text-orange-700' },
};

const statusConfig: Record<string, { color: string; bg: string; icon: React.ReactNode }> = {
  pending: { color: 'text-yellow-700', bg: 'bg-yellow-100', icon: <Clock className="w-3.5 h-3.5" /> },
  accepted: { color: 'text-green-700', bg: 'bg-green-100', icon: <CheckCircle className="w-3.5 h-3.5" /> },
  rejected: { color: 'text-red-700', bg: 'bg-red-100', icon: <XCircle className="w-3.5 h-3.5" /> },
  quotes_received: { color: 'text-blue-700', bg: 'bg-blue-100', icon: <FileText className="w-3.5 h-3.5" /> },
  expired: { color: 'text-gray-700', bg: 'bg-gray-100', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
};

export default function EstimatesPage() {
  const [activeTab, setActiveTab] = useState<'estimates' | 'quotes'>('estimates');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [expandedEstimate, setExpandedEstimate] = useState<string | null>(null);
  const [expandedQuote, setExpandedQuote] = useState<string | null>(null);

  const totalEstimates = mockEstimates.length;
  const pendingQuotes = mockQuoteRequests.filter(q => q.status === 'pending' || q.status === 'quotes_received').length;
  const acceptedEstimates = mockEstimates.filter(e => e.status === 'accepted').length;
  const totalValue = mockEstimates.reduce((sum, e) => sum + e.cost, 0);

  const filteredEstimates = useMemo(() => {
    let ests = [...estimatesWithCustomers];
    if (typeFilter !== 'all') {
      ests = ests.filter(e => e.type === typeFilter);
    }
    if (statusFilter !== 'all') {
      ests = ests.filter(e => e.status === statusFilter);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      ests = ests.filter(e =>
        e.customerName.toLowerCase().includes(query) ||
        e.type.toLowerCase().includes(query)
      );
    }
    return ests;
  }, [typeFilter, statusFilter, searchQuery]);

  const filteredQuoteRequests = useMemo(() => {
    let quotes = [...mockQuoteRequests];
    if (statusFilter !== 'all') {
      quotes = quotes.filter(q => q.status === statusFilter);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      quotes = quotes.filter(q =>
        q.contact.name.toLowerCase().includes(query) ||
        q.contact.email.toLowerCase().includes(query)
      );
    }
    return quotes;
  }, [statusFilter, searchQuery]);

  const stats = [
    {
      label: 'Total Estimates',
      value: totalEstimates.toLocaleString(),
      icon: FileText,
      change: '+8%',
      positive: true,
      color: 'bg-blue-500'
    },
    {
      label: 'Pending Quotes',
      value: pendingQuotes.toLocaleString(),
      icon: Clock,
      change: '+3',
      positive: false,
      color: 'bg-yellow-500'
    },
    {
      label: 'Accepted',
      value: acceptedEstimates.toLocaleString(),
      icon: CheckCircle,
      change: '+15%',
      positive: true,
      color: 'bg-green-500'
    },
    {
      label: 'Total Value',
      value: `$${totalValue.toLocaleString()}`,
      icon: DollarSign,
      change: '+28%',
      positive: true,
      color: 'bg-purple-500'
    }
  ];

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Estimates & Quotes</h1>
            <p className="text-gray-600 mt-1">Manage estimates, quote requests, and provider responses</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-5 border border-gray-200"
              >
                <div className="flex items-start justify-between">
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${
                    stat.positive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className="w-4 h-4" />
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => { setActiveTab('estimates'); setStatusFilter('all'); }}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'estimates'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Estimates ({mockEstimates.length})
          </button>
          <button
            onClick={() => { setActiveTab('quotes'); setStatusFilter('all'); }}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'quotes'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Quote Requests ({mockQuoteRequests.length})
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={activeTab === 'estimates' ? 'Search estimates...' : 'Search quote requests...'}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
            />
          </div>
          {activeTab === 'estimates' && (
            <div className="relative">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="maintenance">Maintenance</option>
                <option value="construction">Construction</option>
                <option value="repair">Repair</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          )}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
            >
              <option value="all">All Status</option>
              {activeTab === 'estimates' ? (
                <>
                  <option value="pending">Pending</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </>
              ) : (
                <>
                  <option value="pending">Pending</option>
                  <option value="quotes_received">Quotes Received</option>
                  <option value="accepted">Accepted</option>
                  <option value="expired">Expired</option>
                </>
              )}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Estimates Tab */}
        {activeTab === 'estimates' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden"
          >
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="w-8 px-4 py-3"></th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Health Score</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Cost</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredEstimates.map((est, index) => {
                  const tc = typeColors[est.type];
                  const sc = statusConfig[est.status];
                  const isExpanded = expandedEstimate === est.id;

                  return (
                    <>
                      <motion.tr
                        key={est.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.03 }}
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => setExpandedEstimate(isExpanded ? null : est.id)}
                      >
                        <td className="px-4 py-4">
                          <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                        </td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${tc.bg} ${tc.text}`}>
                            {typeIcons[est.type]}
                            {est.type}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-medium text-gray-900">{est.customerName}</p>
                          <p className="text-sm text-gray-500">{est.customerEmail}</p>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {new Date(est.date).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-4">
                          {est.healthScore !== undefined ? (
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${getHealthScoreBg(est.healthScore)} ${getHealthScoreColor(est.healthScore)}`}>
                              <Heart className="w-3 h-3" />
                              {est.healthScore}%
                            </span>
                          ) : (
                            <span className="text-sm text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="font-semibold text-gray-900">${est.cost.toLocaleString()}</span>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${sc.bg} ${sc.color}`}>
                            {sc.icon}
                            {est.status}
                          </span>
                        </td>
                      </motion.tr>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.tr
                            key={`${est.id}-detail`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <td colSpan={7} className="px-6 py-4 bg-gray-50">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Issues */}
                                {est.issues.length > 0 && (
                                  <div>
                                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Issues Detected</h4>
                                    <ul className="space-y-1">
                                      {est.issues.map((issue, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                                          <AlertTriangle className="w-3.5 h-3.5 text-yellow-500" />
                                          {issue}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                                {/* Products/Breakdown */}
                                <div>
                                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Cost Breakdown</h4>
                                  <div className="space-y-1">
                                    {est.products.map((product, i) => (
                                      <div key={i} className="flex justify-between text-sm">
                                        <span className="text-gray-600">
                                          {product.name}
                                          {product.quantity && product.quantity > 1 ? ` x${product.quantity}` : ''}
                                        </span>
                                        <span className="font-medium text-gray-900">${product.price.toLocaleString()}</span>
                                      </div>
                                    ))}
                                    <div className="pt-2 mt-2 border-t border-gray-200 flex justify-between">
                                      <span className="font-semibold text-gray-700">Total</span>
                                      <span className="font-bold text-gray-900">${est.cost.toLocaleString()}</span>
                                    </div>
                                  </div>
                                </div>
                                {/* Pool Info (construction) */}
                                {est.poolType && (
                                  <div>
                                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Pool Details</h4>
                                    <p className="text-sm text-gray-600">Type: {est.poolType}</p>
                                    {est.dimensions && (
                                      <p className="text-sm text-gray-600">
                                        Dimensions: {est.dimensions.length}ft x {est.dimensions.width}ft x {est.dimensions.depth}ft
                                      </p>
                                    )}
                                  </div>
                                )}
                              </div>
                            </td>
                          </motion.tr>
                        )}
                      </AnimatePresence>
                    </>
                  );
                })}
              </tbody>
            </table>

            {filteredEstimates.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No estimates found</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Quote Requests Tab */}
        {activeTab === 'quotes' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden"
          >
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="w-8 px-4 py-3"></th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Configuration</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">AI Estimate</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Quotes</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredQuoteRequests.map((qr, index) => {
                  const sc = statusConfig[qr.status];
                  const isExpanded = expandedQuote === qr.id;

                  return (
                    <>
                      <motion.tr
                        key={qr.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.03 }}
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => setExpandedQuote(isExpanded ? null : qr.id)}
                      >
                        <td className="px-4 py-4">
                          <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-medium text-gray-900">{qr.contact.name}</p>
                          <p className="text-sm text-gray-500">{qr.contact.email}</p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-sm text-gray-900 capitalize">{qr.configuration.model} - {qr.configuration.location}</p>
                          <p className="text-xs text-gray-500">
                            {qr.configuration.dimensions.length}m x {qr.configuration.dimensions.width}m x {qr.configuration.dimensions.depth}m
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-sm font-medium text-gray-900">
                            ${qr.aiEstimate.low.toLocaleString()} - ${qr.aiEstimate.high.toLocaleString()}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                            {qr.quotes.length} received
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${sc.bg} ${sc.color}`}>
                            {sc.icon}
                            {qr.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">
                          {new Date(qr.createdAt).toLocaleDateString()}
                        </td>
                      </motion.tr>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.tr
                            key={`${qr.id}-detail`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <td colSpan={7} className="px-6 py-4 bg-gray-50">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Contact Info */}
                                <div>
                                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Contact Information</h4>
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                      <User className="w-3.5 h-3.5 text-gray-400" />
                                      {qr.contact.name}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                                      {qr.contact.email}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                      <Phone className="w-3.5 h-3.5 text-gray-400" />
                                      {qr.contact.phone}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                                      {qr.contact.city}, {qr.contact.region}
                                    </div>
                                  </div>
                                </div>
                                {/* Configuration */}
                                <div>
                                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Pool Configuration</h4>
                                  <div className="space-y-1 text-sm text-gray-600">
                                    <p>Model: <span className="font-medium text-gray-900 capitalize">{qr.configuration.model}</span></p>
                                    <p>Location: <span className="font-medium text-gray-900 capitalize">{qr.configuration.location}</span></p>
                                    <p>Floor: <span className="font-medium text-gray-900 capitalize">{qr.configuration.floorType}</span></p>
                                    <p>Liner: <span className="font-medium text-gray-900 capitalize">{qr.configuration.linerColor}</span></p>
                                    <p>Border: <span className="font-medium text-gray-900 capitalize">{qr.configuration.borderType}</span></p>
                                    <p>Equipment: <span className="font-medium text-gray-900 capitalize">{qr.configuration.equipment.join(', ')}</span></p>
                                  </div>
                                </div>
                                {/* Quotes */}
                                <div>
                                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Provider Quotes ({qr.quotes.length})</h4>
                                  <div className="space-y-2">
                                    {qr.quotes.map(quote => (
                                      <div key={quote.id} className="p-2 bg-white rounded-lg border border-gray-200">
                                        <div className="flex justify-between items-start">
                                          <div>
                                            <p className="text-sm font-medium text-gray-900">{quote.provider.name}</p>
                                            <p className="text-xs text-gray-500">{quote.timeline}</p>
                                          </div>
                                          <div className="text-right">
                                            <p className="text-sm font-bold text-gray-900">${quote.price.toLocaleString()}</p>
                                            {quote.badges && quote.badges.map(badge => (
                                              <span key={badge} className="text-[10px] px-1.5 py-0.5 bg-admin-primary/10 text-admin-primary rounded-full font-medium">
                                                {badge}
                                              </span>
                                            ))}
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </td>
                          </motion.tr>
                        )}
                      </AnimatePresence>
                    </>
                  );
                })}
              </tbody>
            </table>

            {filteredQuoteRequests.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No quote requests found</p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
