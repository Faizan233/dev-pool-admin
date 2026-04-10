'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Users,
  UserCheck,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  BarChart3,
  Tags,
  Package,
  Clock,
  CheckCircle,
  AlertTriangle,
  Star
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { currentAdmin, adminDashboardStats, mockOrders, mockUsers, analyticsData } from '@/lib/mockData';

export default function DashboardPage() {
  const t = useTranslations('dashboard');

  const stats = [
    {
      label: t('stats.totalUsers'),
      value: adminDashboardStats.totalUsers.toLocaleString(),
      icon: Users,
      change: '+12%',
      positive: true,
      color: 'bg-blue-500',
      href: '/users'
    },
    {
      label: t('stats.activeProviders'),
      value: adminDashboardStats.activeProviders.toLocaleString(),
      icon: UserCheck,
      change: '+8%',
      positive: true,
      color: 'bg-green-500',
      href: '/users?tab=providers'
    },
    {
      label: t('stats.monthlyOrders'),
      value: adminDashboardStats.monthlyOrders.toLocaleString(),
      icon: ShoppingCart,
      change: '+15%',
      positive: true,
      color: 'bg-purple-500',
      href: '/orders'
    },
    {
      label: t('stats.revenue'),
      value: `$${(adminDashboardStats.revenue / 1000).toFixed(0)}K`,
      icon: DollarSign,
      change: '+23%',
      positive: true,
      color: 'bg-amber-500',
      href: '/reports'
    }
  ];

  const quickActions = [
    { label: t('quickActions.viewAnalytics'), icon: BarChart3, href: '/reports', color: 'text-blue-600 bg-blue-50' },
    { label: t('quickActions.manageTags'), icon: Tags, href: '/tags', color: 'text-purple-600 bg-purple-50' },
    { label: t('quickActions.contentManager'), icon: Package, href: '/content', color: 'text-orange-600 bg-orange-50' },
    { label: t('quickActions.userManagement'), icon: Users, href: '/users', color: 'text-green-600 bg-green-50' }
  ];

  const recentOrders = mockOrders.slice(0, 5);
  const pendingUsers = mockUsers.filter(u => u.status === 'pending');

  // Calculate max for chart
  const maxRevenue = Math.max(...analyticsData.revenueByMonth.map(d => d.revenue));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
            <p className="text-gray-600 mt-1">
              {t('welcome')}, {currentAdmin.name.split(' ')[0]}! {t('subtitle')}
            </p>
          </div>
          <div className="text-sm text-gray-500">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Link key={stat.label} href={stat.href}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-md hover:border-admin-primary/30 transition-all cursor-pointer"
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
              </Link>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link key={action.label} href={action.href}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all cursor-pointer flex items-center gap-3"
              >
                <div className={`p-2 rounded-lg ${action.color}`}>
                  <action.icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-gray-900">{action.label}</span>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-gray-900">{t('revenueOverview')}</h3>
              <Link href="/reports" className="text-sm text-admin-primary hover:underline flex items-center gap-1">
                {t('viewDetails')} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="h-48 flex items-end gap-3">
              {analyticsData.revenueByMonth.map((data, index) => (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.revenue / maxRevenue) * 100}%` }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    className="w-full bg-gradient-to-t from-admin-primary to-admin-primary/60 rounded-t-lg relative group cursor-pointer min-h-[8px]"
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                      ${data.revenue.toLocaleString()}
                    </div>
                  </motion.div>
                  <span className="text-xs text-gray-500">{data.month}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Pending Approvals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-xl border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{t('pendingApprovals')}</h3>
              <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">
                {pendingUsers.length} {t('pending')}
              </span>
            </div>
            {pendingUsers.length > 0 ? (
              <div className="space-y-3">
                {pendingUsers.slice(0, 4).map((user) => (
                  <div key={user.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 text-sm truncate">{user.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    <AlertTriangle className="w-4 h-4 text-yellow-500" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <CheckCircle className="w-12 h-12 mx-auto mb-2" />
                <p>{t('noPendingApprovals')}</p>
              </div>
            )}
            <Link
              href="/users?status=pending"
              className="block mt-4 text-center text-sm text-admin-primary hover:underline"
            >
              {t('viewAllPending')}
            </Link>
          </motion.div>
        </div>

        {/* Recent Orders & Top Providers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-xl border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{t('recentOrders')}</h3>
              <Link href="/orders" className="text-sm text-admin-primary hover:underline flex items-center gap-1">
                {t('viewAll')} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{order.orderNumber}</p>
                    <p className="text-sm text-gray-500">{order.customerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">${order.total.toLocaleString()}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      order.status === 'completed' ? 'bg-green-100 text-green-700' :
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top Providers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-xl border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{t('topProviders')}</h3>
              <Link href="/reports" className="text-sm text-admin-primary hover:underline flex items-center gap-1">
                {t('viewReport')} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {analyticsData.topProviders.slice(0, 5).map((provider, index) => (
                <div key={provider.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-admin-primary text-white text-xs flex items-center justify-center font-medium">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-gray-900">{provider.name}</p>
                      <p className="text-sm text-gray-500">{provider.orders} {t('orders')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium">{provider.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
