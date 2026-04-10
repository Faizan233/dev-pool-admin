'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Briefcase,
  Package,
  Tags,
  ShoppingCart,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  Bell,
  Menu,
  X,
  ChevronDown,
  Shield,
  MapPin,
  Handshake,
  Calendar,
  Wrench,
  CreditCard,
  Palette,
  FileText,
  FileEdit,
  Cog,
  Wallet,
  Award,
  Brain
} from 'lucide-react';
import { currentAdmin } from '@/lib/mockData';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { id: 'dashboard', href: '/dashboard', icon: LayoutDashboard },
  { id: 'users', href: '/users', icon: Users },
  { id: 'bookings', href: '/bookings', icon: Calendar },
  { id: 'orders', href: '/orders', icon: ShoppingCart },
  { id: 'services', href: '/services', icon: Wrench },
  { id: 'products', href: '/products', icon: Package },
  { id: 'estimates', href: '/estimates', icon: FileText },
  { id: 'subscriptions', href: '/subscriptions', icon: CreditCard },
  { id: 'configurator', href: '/configurator', icon: Palette },
  { id: 'reports', href: '/reports', icon: BarChart3 },
  { id: 'payouts', href: '/payouts', icon: Wallet },
  { id: 'tags', href: '/tags', icon: Tags },
  { id: 'content', href: '/content', icon: FileEdit },
  { id: 'zones', href: '/zones', icon: MapPin },
  { id: 'partners', href: '/partners', icon: Handshake },
  { id: 'featured', href: '/featured-providers', icon: Award },
  { id: 'platform', href: '/platform', icon: Cog },
  { id: 'aiRules', href: '/ai-rules', icon: Brain },
];

const bottomNavItems = [
  { id: 'settings', href: '/settings', icon: Settings },
  { id: 'support', href: '/support', icon: HelpCircle },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const t = useTranslations('nav');
  const tNotif = useTranslations('notifications');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifications = [
    { id: 1, message: 'New provider registration pending', time: '5 min ago', unread: true },
    { id: 2, message: 'System backup completed', time: '1 hour ago', unread: true },
    { id: 3, message: 'Monthly report ready', time: '3 hours ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-gray-900 text-white flex flex-col transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Image src="/logo.svg" alt="PoolMatch" width={140} height={35} className="brightness-0 invert" />
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 hover:bg-gray-800 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-admin-primary text-white'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{t(item.id)}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom nav */}
        <div className="p-4 border-t border-gray-800 space-y-1">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-admin-primary text-white'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{t(item.id)}</span>
              </Link>
            );
          })}
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-900/20 transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">{t('logout')}</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Top header */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1" />

          <div className="flex items-center gap-2">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileOpen(false);
                }}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-admin-primary text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
                  >
                    <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                      <h3 className="font-semibold">{tNotif('title')}</h3>
                      <span className="text-xs text-admin-primary">
                        {unreadCount} {tNotif('unread')}
                      </span>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                            notif.unread ? 'bg-red-50/50' : ''
                          }`}
                        >
                          <p className="text-sm text-gray-800">{notif.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                    <button className="w-full p-3 text-sm text-admin-primary hover:bg-gray-50 transition-colors">
                      {tNotif('markAllRead')}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <img
                  src={currentAdmin.avatar}
                  alt={currentAdmin.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="hidden sm:block text-sm font-medium text-gray-700">
                  {currentAdmin.name}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
                  >
                    <div className="p-4 border-b border-gray-200">
                      <p className="font-medium text-gray-900">{currentAdmin.name}</p>
                      <p className="text-sm text-gray-500">{currentAdmin.email}</p>
                      <span className="inline-block mt-2 px-2 py-1 bg-admin-primary/10 text-admin-primary text-xs rounded-full">
                        {currentAdmin.role.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                    <div className="p-2">
                      <Link
                        href="/settings"
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100"
                      >
                        <Settings className="w-4 h-4" />
                        <span className="text-sm">Settings</span>
                      </Link>
                      <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50">
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">{t('logout')}</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
