'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Image,
  Bell,
  HelpCircle,
  Plus,
  Calendar,
  EyeOff,
  Edit,
  Trash2,
  ChevronDown,
  ExternalLink,
  AlertTriangle,
  Info,
  CheckCircle,
  Gift
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockBanners, mockNotifications, mockFAQs, Banner, SystemNotification, FAQ, ContentStatus } from '@/lib/mockData';

type ContentTab = 'banners' | 'notifications' | 'faqs';

const statusConfig: Record<ContentStatus, { color: string; bg: string; icon: React.ReactNode }> = {
  active: { color: 'text-green-700', bg: 'bg-green-100', icon: <CheckCircle className="w-3.5 h-3.5" /> },
  inactive: { color: 'text-gray-700', bg: 'bg-gray-100', icon: <EyeOff className="w-3.5 h-3.5" /> },
  scheduled: { color: 'text-blue-700', bg: 'bg-blue-100', icon: <Calendar className="w-3.5 h-3.5" /> }
};

const notifTypeConfig: Record<string, { color: string; bg: string; icon: React.ReactNode }> = {
  info: { color: 'text-blue-700', bg: 'bg-blue-100', icon: <Info className="w-4 h-4" /> },
  warning: { color: 'text-yellow-700', bg: 'bg-yellow-100', icon: <AlertTriangle className="w-4 h-4" /> },
  success: { color: 'text-green-700', bg: 'bg-green-100', icon: <CheckCircle className="w-4 h-4" /> },
  promo: { color: 'text-purple-700', bg: 'bg-purple-100', icon: <Gift className="w-4 h-4" /> }
};

export default function ContentPage() {
  const [activeTab, setActiveTab] = useState<ContentTab>('banners');

  const tabs: { id: ContentTab; label: string; icon: React.ReactNode; count: number }[] = [
    { id: 'banners', label: 'Banners', icon: <Image className="w-4 h-4" />, count: mockBanners.length },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" />, count: mockNotifications.length },
    { id: 'faqs', label: 'FAQs', icon: <HelpCircle className="w-4 h-4" />, count: mockFAQs.length }
  ];

  const getAddLink = () => {
    switch (activeTab) {
      case 'banners': return '/content/banners/new';
      case 'notifications': return '/content/notifications/new';
      case 'faqs': return '/content/faqs/new';
    }
  };

  const getAddLabel = () => {
    switch (activeTab) {
      case 'banners': return 'Add Banner';
      case 'notifications': return 'Add Notification';
      case 'faqs': return 'Add FAQ';
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Content Management</h1>
            <p className="text-gray-600">Manage banners, notifications, and FAQs</p>
          </div>
          <Link href={getAddLink()}>
            <button className="flex items-center gap-2 px-4 py-2 bg-admin-primary text-white rounded-lg hover:bg-admin-primary/90 transition-colors">
              <Plus className="w-4 h-4" />
              {getAddLabel()}
            </button>
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg w-fit mb-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.icon}
              {tab.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                activeTab === tab.id ? 'bg-admin-primary text-white' : 'bg-gray-200'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'banners' && (
            <motion.div
              key="banners"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {mockBanners.map((banner, index) => (
                <BannerCard key={banner.id} banner={banner} index={index} />
              ))}
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div
              key="notifications"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {mockNotifications.map((notification, index) => (
                <NotificationCard key={notification.id} notification={notification} index={index} />
              ))}
            </motion.div>
          )}

          {activeTab === 'faqs' && (
            <motion.div
              key="faqs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {mockFAQs.map((faq, index) => (
                <FAQCard key={faq.id} faq={faq} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}

function BannerCard({ banner, index }: { banner: Banner; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden"
    >
      {/* Banner Image */}
      <div className="relative h-40 bg-gray-100">
        <img
          src={banner.image}
          alt={banner.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2">
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig[banner.status].bg} ${statusConfig[banner.status].color}`}>
            {statusConfig[banner.status].icon}
            {banner.status}
          </span>
        </div>
      </div>

      {/* Banner Info */}
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">{banner.title}</h3>
            {banner.subtitle && (
              <p className="text-sm text-gray-500">{banner.subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Link href={`/content/banners/${banner.id}/edit`}>
              <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-admin-primary transition-colors">
                <Edit className="w-4 h-4" />
              </button>
            </Link>
            <button className="p-1.5 hover:bg-red-50 rounded text-gray-500 hover:text-red-600 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
          <span className="capitalize">{banner.position.replace('_', ' ')}</span>
          {banner.link && (
            <a href={banner.link} className="flex items-center gap-1 text-admin-primary hover:underline">
              <ExternalLink className="w-3 h-3" /> Link
            </a>
          )}
        </div>

        {(banner.startDate || banner.endDate) && (
          <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
            <Calendar className="w-3 h-3" />
            {banner.startDate && new Date(banner.startDate).toLocaleDateString()}
            {banner.endDate && ` - ${new Date(banner.endDate).toLocaleDateString()}`}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function NotificationCard({ notification, index }: { notification: SystemNotification; index: number }) {
  const typeConfig = notifTypeConfig[notification.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-xl border border-gray-200 p-4"
    >
      <div className="flex items-start gap-4">
        <div className={`p-2 rounded-lg ${typeConfig.bg}`}>
          <span className={typeConfig.color}>{typeConfig.icon}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold text-gray-900">{notification.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig[notification.status].bg} ${statusConfig[notification.status].color}`}>
                {statusConfig[notification.status].icon}
                {notification.status}
              </span>
              <Link href={`/content/notifications/${notification.id}/edit`}>
                <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-admin-primary transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
              </Link>
              <button className="p-1.5 hover:bg-red-50 rounded text-gray-500 hover:text-red-600 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-3 text-sm">
            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded capitalize">
              {notification.target === 'all' ? 'All Users' : notification.target}
            </span>
            <span className={`px-2 py-0.5 rounded capitalize ${typeConfig.bg} ${typeConfig.color}`}>
              {notification.type}
            </span>
            {(notification.startDate || notification.endDate) && (
              <span className="flex items-center gap-1 text-gray-400">
                <Calendar className="w-3 h-3" />
                {notification.startDate && new Date(notification.startDate).toLocaleDateString()}
                {notification.endDate && ` - ${new Date(notification.endDate).toLocaleDateString()}`}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FAQCard({ faq, index }: { faq: FAQ; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden"
    >
      <div
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-xs flex items-center justify-center font-medium">
            {faq.order}
          </span>
          <div>
            <h3 className="font-medium text-gray-900">{faq.question}</h3>
            <span className="text-xs text-gray-500">{faq.category}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig[faq.status].bg} ${statusConfig[faq.status].color}`}>
            {faq.status}
          </span>
          <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
            <Link href={`/content/faqs/${faq.id}/edit`}>
              <button className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-admin-primary transition-colors">
                <Edit className="w-4 h-4" />
              </button>
            </Link>
            <button className="p-1.5 hover:bg-red-50 rounded text-gray-500 hover:text-red-600 transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-0">
              <div className="p-4 bg-gray-50 rounded-lg text-gray-600">
                {faq.answer}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
