'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingCart,
  DollarSign,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  RefreshCw,
  Star,
  MapPin,
  Percent,
  Clock,
  CheckCircle,
  XCircle,
  Award,
  Building2,
  Zap
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { analyticsData, adminDashboardStats } from '@/lib/mockData';

type TimeRange = 'thisMonth' | 'lastMonth' | 'thisYear' | 'custom';

// --- Mock Data for New Sections ---

const zonePerformanceData = [
  { zone: 'South Florida', revenue: 128500, orders: 342, providers: 45, customers: 1280, avgOrderValue: 376, growth: 18.2 },
  { zone: 'Greater Paris', revenue: 95200, orders: 267, providers: 38, customers: 920, avgOrderValue: 357, growth: 12.5 },
  { zone: 'Barcelona Metro', revenue: 78400, orders: 198, providers: 29, customers: 710, avgOrderValue: 396, growth: 22.1 },
  { zone: 'Amsterdam Region', revenue: 67300, orders: 178, providers: 24, customers: 580, avgOrderValue: 378, growth: 8.7 },
  { zone: 'Lisbon Coast', revenue: 54100, orders: 142, providers: 19, customers: 420, avgOrderValue: 381, growth: 31.4 },
  { zone: 'Milan District', revenue: 48900, orders: 128, providers: 17, customers: 380, avgOrderValue: 382, growth: -2.3 },
  { zone: 'Berlin Metro', revenue: 41200, orders: 109, providers: 14, customers: 310, avgOrderValue: 378, growth: 5.1 },
];

const commissionTrackingData = {
  totals: {
    totalCommissions: 87420,
    platformShare: 24350,
    partnerShare: 38640,
    providerShare: 24430,
  },
  monthly: [
    { month: 'Sep 2025', revenue: 72400, platformComm: 3620, partnerComm: 5792, providerPayout: 62988 },
    { month: 'Oct 2025', revenue: 81200, platformComm: 4060, partnerComm: 6496, providerPayout: 70644 },
    { month: 'Nov 2025', revenue: 94800, platformComm: 4740, partnerComm: 7584, providerPayout: 82476 },
    { month: 'Dec 2025', revenue: 112500, platformComm: 5625, partnerComm: 9000, providerPayout: 97875 },
    { month: 'Jan 2026', revenue: 98300, platformComm: 4915, partnerComm: 7864, providerPayout: 85521 },
    { month: 'Feb 2026', revenue: 105600, platformComm: 5280, partnerComm: 8448, providerPayout: 91872 },
  ],
};

const bookingTrendsData = {
  months: [
    { month: 'Sep', bookings: 245 },
    { month: 'Oct', bookings: 312 },
    { month: 'Nov', bookings: 287 },
    { month: 'Dec', bookings: 398 },
    { month: 'Jan', bookings: 356 },
    { month: 'Feb', bookings: 421 },
  ],
  avgBookingsPerDay: 12.8,
  peakDay: 'Saturday',
  cancellationRate: 4.2,
};

const providerPerformanceData = [
  { name: 'Pierre Dupont', rating: 4.9, jobsCompleted: 187, revenue: 68400, responseTime: '18 min', completionRate: 99.2 },
  { name: 'Marco Rossi', rating: 4.8, jobsCompleted: 162, revenue: 59200, responseTime: '22 min', completionRate: 98.5 },
  { name: 'Hans Mueller', rating: 4.8, jobsCompleted: 148, revenue: 54100, responseTime: '15 min', completionRate: 97.8 },
  { name: 'Sofia Garcia', rating: 4.7, jobsCompleted: 134, revenue: 48900, responseTime: '25 min', completionRate: 98.1 },
  { name: 'Jan de Vries', rating: 4.7, jobsCompleted: 128, revenue: 46700, responseTime: '20 min', completionRate: 96.9 },
  { name: 'Carlos Silva', rating: 4.6, jobsCompleted: 119, revenue: 43500, responseTime: '28 min', completionRate: 97.2 },
  { name: 'Emma Laurent', rating: 4.6, jobsCompleted: 112, revenue: 40900, responseTime: '19 min', completionRate: 98.8 },
  { name: 'Luca Bianchi', rating: 4.5, jobsCompleted: 98, revenue: 35800, responseTime: '32 min', completionRate: 95.4 },
  { name: 'Anna Schmidt', rating: 4.5, jobsCompleted: 91, revenue: 33200, responseTime: '21 min', completionRate: 96.7 },
  { name: 'Miguel Torres', rating: 4.4, jobsCompleted: 84, revenue: 30700, responseTime: '35 min', completionRate: 94.8 },
];

export default function ReportsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>('thisMonth');

  const statsCards = [
    {
      title: 'Total Revenue',
      value: `$${adminDashboardStats.revenue.toLocaleString()}`,
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: 'Total Orders',
      value: adminDashboardStats.monthlyOrders.toLocaleString(),
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'bg-blue-500'
    },
    {
      title: 'Total Users',
      value: adminDashboardStats.totalUsers.toLocaleString(),
      change: '+15.3%',
      trend: 'up',
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      title: 'Active Providers',
      value: adminDashboardStats.activeProviders.toLocaleString(),
      change: '+5.8%',
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-orange-500'
    }
  ];

  // Calculate max values for chart scaling
  const maxRevenue = Math.max(...analyticsData.revenueByMonth.map(d => d.revenue));
  const maxUsers = Math.max(...analyticsData.userGrowth.map(d => d.customers));
  const maxBookings = Math.max(...bookingTrendsData.months.map(d => d.bookings));

  // Zone performance helpers
  const bestZone = zonePerformanceData.reduce((a, b) => a.growth > b.growth ? a : b);
  const worstZone = zonePerformanceData.reduce((a, b) => a.growth < b.growth ? a : b);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
            <p className="text-gray-600">Platform performance and insights</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
              {(['thisMonth', 'lastMonth', 'thisYear'] as TimeRange[]).map(range => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    timeRange === range
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {range === 'thisMonth' ? 'This Month' : range === 'lastMonth' ? 'Last Month' : 'This Year'}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statsCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl border border-gray-200 p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <span className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Revenue Chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Revenue Overview</h3>
            <div className="h-64 flex items-end gap-2">
              {analyticsData.revenueByMonth.map((data, index) => (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.revenue / maxRevenue) * 100}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="w-full bg-gradient-to-t from-admin-primary to-admin-primary/60 rounded-t-lg relative group cursor-pointer"
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      ${data.revenue.toLocaleString()}
                    </div>
                  </motion.div>
                  <span className="text-xs text-gray-500">{data.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* User Growth Chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">User Growth</h3>
            <div className="h-64 flex items-end gap-2">
              {analyticsData.userGrowth.map((data, index) => (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex gap-1 items-end" style={{ height: '100%' }}>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(data.customers / maxUsers) * 100}%` }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="flex-1 bg-blue-500 rounded-t-lg relative group cursor-pointer"
                    >
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {data.customers.toLocaleString()} customers
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(data.providers / maxUsers) * 100}%` }}
                      transition={{ delay: index * 0.1 + 0.05, duration: 0.5 }}
                      className="flex-1 bg-purple-500 rounded-t-lg relative group cursor-pointer"
                    >
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {data.providers.toLocaleString()} providers
                      </div>
                    </motion.div>
                  </div>
                  <span className="text-xs text-gray-500">{data.month}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-blue-500" />
                <span className="text-sm text-gray-600">Customers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-purple-500" />
                <span className="text-sm text-gray-600">Providers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tables Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Top Products */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Top Products</h3>
            <div className="space-y-3">
              {analyticsData.topProducts.map((product, index) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-admin-primary text-white text-xs flex items-center justify-center font-medium">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.sales} sales</p>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900">${product.revenue.toLocaleString()}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Top Providers */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Top Providers</h3>
            <div className="space-y-3">
              {analyticsData.topProviders.map((provider, index) => (
                <motion.div
                  key={provider.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-medium">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-gray-900">{provider.name}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>{provider.orders} orders</span>
                        <span className="flex items-center gap-0.5">
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          {provider.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900">${provider.revenue.toLocaleString()}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Orders by Status */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Orders by Status</h3>
            <div className="space-y-3">
              {analyticsData.ordersByStatus.map((item, index) => {
                const total = analyticsData.ordersByStatus.reduce((sum, i) => sum + i.count, 0);
                const percentage = ((item.count / total) * 100).toFixed(1);
                const colors = ['bg-green-500', 'bg-purple-500', 'bg-yellow-500', 'bg-red-500', 'bg-orange-500'];
                return (
                  <div key={item.status}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">{item.status}</span>
                      <span className="text-sm font-medium text-gray-900">{item.count} ({percentage}%)</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className={`h-full ${colors[index % colors.length]} rounded-full`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Revenue by Category */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Revenue by Category</h3>
            <div className="space-y-3">
              {analyticsData.revenueByCategory.map((item, index) => {
                const maxCatRevenue = Math.max(...analyticsData.revenueByCategory.map(c => c.revenue));
                const percentage = ((item.revenue / maxCatRevenue) * 100).toFixed(0);
                const colors = ['bg-blue-500', 'bg-red-500', 'bg-cyan-500', 'bg-yellow-500', 'bg-gray-500', 'bg-green-500'];
                return (
                  <div key={item.category}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">{item.category}</span>
                      <span className="text-sm font-medium text-gray-900">${item.revenue.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className={`h-full ${colors[index % colors.length]} rounded-full`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ============================================ */}
        {/* NEW SECTION: Zone Performance */}
        {/* ============================================ */}
        <div className="mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-admin-primary" />
                <h3 className="font-semibold text-gray-900">Zone Performance</h3>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 rounded-full">
                  <ArrowUpRight className="w-3.5 h-3.5 text-green-600" />
                  <span className="text-xs font-medium text-green-700">Best: {bestZone.zone} (+{bestZone.growth}%)</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-red-50 rounded-full">
                  <ArrowDownRight className="w-3.5 h-3.5 text-red-600" />
                  <span className="text-xs font-medium text-red-700">Worst: {worstZone.zone} ({worstZone.growth}%)</span>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Zone Name</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Orders</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Providers</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Customers</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Order</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Growth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {zonePerformanceData.map((zone, index) => (
                    <motion.tr
                      key={zone.zone}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`hover:bg-gray-50 transition-colors ${
                        zone.zone === bestZone.zone ? 'bg-green-50/50' :
                        zone.zone === worstZone.zone ? 'bg-red-50/50' : ''
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-900">{zone.zone}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-gray-900">${zone.revenue.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-gray-600">{zone.orders}</td>
                      <td className="px-4 py-3 text-right text-gray-600">{zone.providers}</td>
                      <td className="px-4 py-3 text-right text-gray-600">{zone.customers.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-gray-600">${zone.avgOrderValue}</td>
                      <td className="px-4 py-3 text-right">
                        <span className={`inline-flex items-center gap-1 text-sm font-medium ${
                          zone.growth >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {zone.growth >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                          {zone.growth >= 0 ? '+' : ''}{zone.growth}%
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ============================================ */}
        {/* NEW SECTION: Commission Tracking */}
        {/* ============================================ */}
        <div className="mb-6">
          {/* Commission Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {[
              { label: 'Total Commissions', value: commissionTrackingData.totals.totalCommissions, icon: DollarSign, color: 'bg-admin-primary' },
              { label: 'Platform Share', value: commissionTrackingData.totals.platformShare, icon: Building2, color: 'bg-blue-500' },
              { label: 'Partner Share', value: commissionTrackingData.totals.partnerShare, icon: Users, color: 'bg-purple-500' },
              { label: 'Provider Share', value: commissionTrackingData.totals.providerShare, icon: Award, color: 'bg-green-500' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-200 p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900">${stat.value.toLocaleString()}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Commission Split Visual */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
            <div className="flex items-center gap-2 mb-4">
              <Percent className="w-5 h-5 text-admin-primary" />
              <h3 className="font-semibold text-gray-900">Commission Breakdown</h3>
            </div>
            <div className="h-8 flex rounded-xl overflow-hidden mb-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(commissionTrackingData.totals.platformShare / commissionTrackingData.totals.totalCommissions * 100).toFixed(0)}%` }}
                transition={{ duration: 0.8 }}
                className="bg-blue-500 flex items-center justify-center"
              >
                <span className="text-xs text-white font-medium">
                  {(commissionTrackingData.totals.platformShare / commissionTrackingData.totals.totalCommissions * 100).toFixed(0)}%
                </span>
              </motion.div>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(commissionTrackingData.totals.partnerShare / commissionTrackingData.totals.totalCommissions * 100).toFixed(0)}%` }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="bg-purple-500 flex items-center justify-center"
              >
                <span className="text-xs text-white font-medium">
                  {(commissionTrackingData.totals.partnerShare / commissionTrackingData.totals.totalCommissions * 100).toFixed(0)}%
                </span>
              </motion.div>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(commissionTrackingData.totals.providerShare / commissionTrackingData.totals.totalCommissions * 100).toFixed(0)}%` }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-green-500 flex items-center justify-center"
              >
                <span className="text-xs text-white font-medium">
                  {(commissionTrackingData.totals.providerShare / commissionTrackingData.totals.totalCommissions * 100).toFixed(0)}%
                </span>
              </motion.div>
            </div>
            <div className="flex items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-blue-500" />
                <span className="text-sm text-gray-600">Platform (${commissionTrackingData.totals.platformShare.toLocaleString()})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-purple-500" />
                <span className="text-sm text-gray-600">Partner (${commissionTrackingData.totals.partnerShare.toLocaleString()})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-green-500" />
                <span className="text-sm text-gray-600">Provider (${commissionTrackingData.totals.providerShare.toLocaleString()})</span>
              </div>
            </div>
          </div>

          {/* Commission Monthly Table */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Monthly Commission History</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Month</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Platform Commission</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Partner Commissions</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Provider Payouts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {commissionTrackingData.monthly.map((row, index) => (
                    <motion.tr
                      key={row.month}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium text-gray-900">{row.month}</td>
                      <td className="px-4 py-3 text-right text-gray-900 font-medium">${row.revenue.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-blue-600 font-medium">${row.platformComm.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-purple-600 font-medium">${row.partnerComm.toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-green-600 font-medium">${row.providerPayout.toLocaleString()}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ============================================ */}
        {/* NEW SECTION: Booking Trends */}
        {/* ============================================ */}
        <div className="mb-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Bookings Bar Chart */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-admin-primary" />
                <h3 className="font-semibold text-gray-900">Bookings per Month (Last 6 Months)</h3>
              </div>
              <div className="h-64 flex items-end gap-4">
                {bookingTrendsData.months.map((data, index) => (
                  <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(data.bookings / maxBookings) * 100}%` }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg relative group cursor-pointer"
                    >
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {data.bookings} bookings
                      </div>
                    </motion.div>
                    <span className="text-xs text-gray-500 font-medium">{data.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Stats */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl border border-gray-200 p-5"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-blue-100">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Avg Bookings/Day</p>
                    <p className="text-2xl font-bold text-gray-900">{bookingTrendsData.avgBookingsPerDay}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-xl border border-gray-200 p-5"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-green-100">
                    <Zap className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Peak Day</p>
                    <p className="text-2xl font-bold text-gray-900">{bookingTrendsData.peakDay}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl border border-gray-200 p-5"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-red-100">
                    <XCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Cancellation Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{bookingTrendsData.cancellationRate}%</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* ============================================ */}
        {/* NEW SECTION: Provider Performance */}
        {/* ============================================ */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-admin-primary" />
              <h3 className="font-semibold text-gray-900">Provider Performance (Top 10)</h3>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rank</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provider</th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Jobs</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Resp. Time</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Completion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {providerPerformanceData.map((provider, index) => (
                  <motion.tr
                    key={provider.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                        index === 0 ? 'bg-yellow-500' :
                        index === 1 ? 'bg-gray-400' :
                        index === 2 ? 'bg-amber-600' :
                        'bg-gray-300'
                      }`}>
                        {index + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900">{provider.name}</td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium text-gray-900">{provider.rating}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-gray-600">{provider.jobsCompleted}</td>
                    <td className="px-4 py-3 text-right font-medium text-gray-900">${provider.revenue.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center gap-1 text-gray-600">
                        <Clock className="w-3.5 h-3.5" />
                        {provider.responseTime}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={`font-medium ${
                        provider.completionRate >= 98 ? 'text-green-600' :
                        provider.completionRate >= 96 ? 'text-blue-600' :
                        'text-amber-600'
                      }`}>
                        {provider.completionRate}%
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
