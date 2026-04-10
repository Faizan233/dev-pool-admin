'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard,
  Users,
  DollarSign,
  TrendingDown,
  TrendingUp,
  Search,
  ChevronDown,
  Download,
  Edit3,
  Check,
  X,
  Crown,
  Star,
  Zap,
  Sparkles
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { subscriptionPlans } from '@/lib/mockData';
import { SubscriptionPlan } from '@shared/types';

// Mock subscribers data for admin view
const mockSubscribers = [
  { id: '1', name: 'John Doe', email: 'john@example.com', plan: 'Pro', status: 'active' as const, startDate: '2024-08-15', nextBilling: '2025-03-15', amount: 19.99 },
  { id: '2', name: 'Sarah Miller', email: 'sarah@example.com', plan: 'Basic', status: 'active' as const, startDate: '2024-09-01', nextBilling: '2025-03-01', amount: 9.99 },
  { id: '3', name: 'Robert Chen', email: 'robert@example.com', plan: 'Unlimited', status: 'active' as const, startDate: '2024-07-20', nextBilling: '2025-03-20', amount: 39.99 },
  { id: '4', name: 'Emily Watson', email: 'emily@example.com', plan: 'Pro', status: 'cancelled' as const, startDate: '2024-06-10', nextBilling: '-', amount: 19.99 },
  { id: '5', name: 'Michael Brown', email: 'michael@example.com', plan: 'Basic', status: 'active' as const, startDate: '2024-10-05', nextBilling: '2025-03-05', amount: 9.99 },
  { id: '6', name: 'Lisa Park', email: 'lisa@example.com', plan: 'Unlimited', status: 'active' as const, startDate: '2024-05-12', nextBilling: '2025-03-12', amount: 39.99 },
  { id: '7', name: 'David Kim', email: 'david@example.com', plan: 'Free', status: 'active' as const, startDate: '2024-11-01', nextBilling: '-', amount: 0 },
  { id: '8', name: 'Anna Lopez', email: 'anna@example.com', plan: 'Pro', status: 'expired' as const, startDate: '2024-03-15', nextBilling: '-', amount: 19.99 },
  { id: '9', name: 'James Wilson', email: 'james@example.com', plan: 'Basic', status: 'active' as const, startDate: '2024-08-22', nextBilling: '2025-03-22', amount: 9.99 },
  { id: '10', name: 'Maria Garcia', email: 'maria@example.com', plan: 'Free', status: 'active' as const, startDate: '2024-12-01', nextBilling: '-', amount: 0 },
  { id: '11', name: 'Thomas Reed', email: 'thomas@example.com', plan: 'Unlimited', status: 'cancelled' as const, startDate: '2024-04-18', nextBilling: '-', amount: 39.99 },
  { id: '12', name: 'Sophie Adams', email: 'sophie@example.com', plan: 'Pro', status: 'active' as const, startDate: '2024-09-30', nextBilling: '2025-03-30', amount: 19.99 },
];

const planIcons: Record<string, React.ReactNode> = {
  Free: <Star className="w-5 h-5" />,
  Basic: <Zap className="w-5 h-5" />,
  Pro: <Crown className="w-5 h-5" />,
  Unlimited: <Sparkles className="w-5 h-5" />,
};

const planColors: Record<string, { bg: string; text: string; border: string }> = {
  Free: { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' },
  Basic: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  Pro: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  Unlimited: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
};

const statusConfig: Record<string, { color: string; bg: string }> = {
  active: { color: 'text-green-700', bg: 'bg-green-100' },
  cancelled: { color: 'text-red-700', bg: 'bg-red-100' },
  expired: { color: 'text-gray-700', bg: 'bg-gray-100' },
};

export default function SubscriptionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [editingPlan, setEditingPlan] = useState<string | null>(null);
  const [editPrices, setEditPrices] = useState<Record<string, number>>({});

  // Compute plan stats from subscribers
  const planStats = useMemo(() => {
    const stats: Record<string, { subscribers: number; revenue: number }> = {};
    subscriptionPlans.forEach(plan => {
      const subs = mockSubscribers.filter(s => s.plan === plan.name);
      const activeSubs = subs.filter(s => s.status === 'active');
      stats[plan.name] = {
        subscribers: subs.length,
        revenue: activeSubs.reduce((sum, s) => sum + s.amount, 0),
      };
    });
    return stats;
  }, []);

  const totalSubscribers = mockSubscribers.length;
  const activeSubscribers = mockSubscribers.filter(s => s.status === 'active').length;
  const monthlyRevenue = mockSubscribers.filter(s => s.status === 'active').reduce((sum, s) => sum + s.amount, 0);
  const churnRate = ((mockSubscribers.filter(s => s.status === 'cancelled' || s.status === 'expired').length / totalSubscribers) * 100).toFixed(1);

  const filteredSubscribers = useMemo(() => {
    let subs = [...mockSubscribers];
    if (planFilter !== 'all') {
      subs = subs.filter(s => s.plan === planFilter);
    }
    if (statusFilter !== 'all') {
      subs = subs.filter(s => s.status === statusFilter);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      subs = subs.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query)
      );
    }
    return subs;
  }, [planFilter, statusFilter, searchQuery]);

  const handleEditPlan = (planId: string, currentPrice: number) => {
    setEditingPlan(planId);
    setEditPrices({ ...editPrices, [planId]: currentPrice });
  };

  const handleSavePlan = (planId: string) => {
    // In a real app, this would call an API
    setEditingPlan(null);
  };

  const stats = [
    {
      label: 'Total Subscribers',
      value: totalSubscribers.toLocaleString(),
      icon: Users,
      change: '+18%',
      positive: true,
      color: 'bg-blue-500'
    },
    {
      label: 'Active Subscriptions',
      value: activeSubscribers.toLocaleString(),
      icon: CreditCard,
      change: '+12%',
      positive: true,
      color: 'bg-green-500'
    },
    {
      label: 'Monthly Revenue',
      value: `$${monthlyRevenue.toFixed(2)}`,
      icon: DollarSign,
      change: '+23%',
      positive: true,
      color: 'bg-purple-500'
    },
    {
      label: 'Churn Rate',
      value: `${churnRate}%`,
      icon: TrendingDown,
      change: '-2.1%',
      positive: true,
      color: 'bg-amber-500'
    }
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Subscriptions</h1>
            <p className="text-gray-600 mt-1">Manage subscription plans and subscribers</p>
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
                    {stat.positive ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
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

        {/* Plans Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Plans Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {subscriptionPlans.map((plan, index) => {
              const colors = planColors[plan.name] || planColors.Free;
              const pStats = planStats[plan.name] || { subscribers: 0, revenue: 0 };
              const isEditing = editingPlan === plan.id;

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className={`bg-white rounded-xl border ${colors.border} p-5 relative`}
                >
                  {plan.popular && (
                    <span className="absolute -top-2.5 right-3 px-2 py-0.5 bg-admin-primary text-white text-xs rounded-full font-medium">
                      Popular
                    </span>
                  )}
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg ${colors.bg} ${colors.text}`}>
                      {planIcons[plan.name]}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                      {isEditing ? (
                        <div className="flex items-center gap-1 mt-0.5">
                          <span className="text-sm text-gray-500">$</span>
                          <input
                            type="number"
                            step="0.01"
                            value={editPrices[plan.id] ?? plan.price}
                            onChange={(e) => setEditPrices({ ...editPrices, [plan.id]: parseFloat(e.target.value) || 0 })}
                            className="w-20 text-sm border border-gray-300 rounded px-1.5 py-0.5 focus:ring-1 focus:ring-admin-primary outline-none"
                          />
                          <span className="text-sm text-gray-500">/mo</span>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">
                          {plan.price === 0 ? 'Free' : `$${plan.price}/mo`}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Features</span>
                      <span className="font-medium text-gray-900">{plan.features.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Subscribers</span>
                      <span className="font-medium text-gray-900">{pStats.subscribers}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Revenue/mo</span>
                      <span className="font-medium text-gray-900">${pStats.revenue.toFixed(2)}</span>
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleSavePlan(plan.id)}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Save
                      </button>
                      <button
                        onClick={() => setEditingPlan(null)}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleEditPlan(plan.id, plan.price)}
                      className="w-full flex items-center justify-center gap-1 px-3 py-1.5 border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit Plan
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Subscribers List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Subscribers</h2>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subscribers..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
              />
            </div>
            <div className="relative">
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
              >
                <option value="all">All Plans</option>
                {subscriptionPlans.map(p => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="cancelled">Cancelled</option>
                <option value="expired">Expired</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Plan</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Started</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Next Billing</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredSubscribers.map((sub, index) => {
                  const colors = planColors[sub.plan] || planColors.Free;
                  const sConfig = statusConfig[sub.status];
                  return (
                    <motion.tr
                      key={sub.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.03 }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">{sub.name}</p>
                          <p className="text-sm text-gray-500">{sub.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}>
                          {planIcons[sub.plan]}
                          {sub.plan}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${sConfig.bg} ${sConfig.color}`}>
                          {sub.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(sub.startDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {sub.nextBilling === '-' ? '-' : new Date(sub.nextBilling).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-semibold text-gray-900">
                          {sub.amount === 0 ? 'Free' : `$${sub.amount.toFixed(2)}`}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>

            {filteredSubscribers.length === 0 && (
              <div className="text-center py-12">
                <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No subscribers found</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
