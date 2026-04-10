'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import {
  User,
  Bell,
  Shield,
  Camera,
  Mail,
  Phone,
  Save,
  ToggleLeft,
  ToggleRight,
  Lock,
  Eye,
  EyeOff,
  Smartphone,
  Monitor,
  Globe,
  Clock,
  LogOut,
  BadgeCheck
} from 'lucide-react';
import Image from 'next/image';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { currentAdmin } from '@/lib/mockData';

type SettingsTab = 'profile' | 'notifications' | 'security';

export default function SettingsPage() {
  const t = useTranslations('settings');
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [admin] = useState(currentAdmin);

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [notifications, setNotifications] = useState({
    newRegistrations: true,
    providerApprovals: true,
    orderAlerts: true,
    paymentIssues: true,
    systemUpdates: false,
    weeklyReports: true
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const tabs = [
    { key: 'profile' as const, label: t('profile'), icon: User },
    { key: 'notifications' as const, label: t('notifications'), icon: Bell },
    { key: 'security' as const, label: t('security'), icon: Shield }
  ];

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications({ ...notifications, [key]: !notifications[key] });
  };

  const activeSessions = [
    {
      id: '1',
      device: 'Chrome on Windows',
      icon: Monitor,
      location: 'Miami, FL',
      ip: '192.168.1.100',
      lastActive: 'Now',
      current: true
    },
    {
      id: '2',
      device: 'Safari on iPhone',
      icon: Smartphone,
      location: 'Miami, FL',
      ip: '192.168.1.105',
      lastActive: '2 hours ago',
      current: false
    },
    {
      id: '3',
      device: 'Firefox on MacOS',
      icon: Globe,
      location: 'New York, NY',
      ip: '10.0.0.42',
      lastActive: '1 day ago',
      current: false
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('title')}</h1>
          <p className="text-slate-500 mt-1">{t('subtitle')}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                      activeTab === tab.key
                        ? 'bg-admin-primary/10 text-admin-primary border-l-4 border-admin-primary'
                        : 'text-slate-600 hover:bg-slate-50 border-l-4 border-transparent'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-slate-900">{t('editProfile')}</h2>

                  {/* Avatar Section */}
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <Image
                        src={admin.avatar}
                        alt={admin.name}
                        width={96}
                        height={96}
                        className="rounded-full border-4 border-gray-100 object-cover"
                      />
                      <button className="absolute bottom-0 right-0 p-2 bg-admin-primary text-white rounded-full hover:bg-admin-secondary transition-colors">
                        <Camera className="w-4 h-4" />
                      </button>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{admin.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-admin-primary/10 text-admin-primary text-sm font-medium rounded-full">
                          <BadgeCheck className="w-4 h-4" />
                          {t('roleSuperAdmin')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          <User className="w-4 h-4 inline mr-1" />
                          {t('fullName')}
                        </label>
                        <input
                          type="text"
                          defaultValue={admin.name}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          <Mail className="w-4 h-4 inline mr-1" />
                          {t('emailAddress')}
                        </label>
                        <input
                          type="email"
                          defaultValue={admin.email}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          <Phone className="w-4 h-4 inline mr-1" />
                          {t('phoneNumber')}
                        </label>
                        <input
                          type="tel"
                          defaultValue="+1 (305) 555-0100"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          <Shield className="w-4 h-4 inline mr-1" />
                          {t('role')}
                        </label>
                        <input
                          type="text"
                          value={t('roleSuperAdmin')}
                          disabled
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-slate-500 cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-admin-primary text-white font-semibold rounded-xl hover:bg-admin-secondary transition-colors">
                      <Save className="w-4 h-4" />
                      {t('saveChanges')}
                    </button>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-slate-900">{t('notifications')}</h2>
                  <p className="text-slate-500 text-sm">{t('notificationsSubtitle')}</p>

                  <div className="space-y-4">
                    {[
                      { key: 'newRegistrations', label: t('notifNewRegistrations'), description: t('notifNewRegistrationsDesc') },
                      { key: 'providerApprovals', label: t('notifProviderApprovals'), description: t('notifProviderApprovalsDesc') },
                      { key: 'orderAlerts', label: t('notifOrderAlerts'), description: t('notifOrderAlertsDesc') },
                      { key: 'paymentIssues', label: t('notifPaymentIssues'), description: t('notifPaymentIssuesDesc') },
                      { key: 'systemUpdates', label: t('notifSystemUpdates'), description: t('notifSystemUpdatesDesc') },
                      { key: 'weeklyReports', label: t('notifWeeklyReports'), description: t('notifWeeklyReportsDesc') }
                    ].map((item, index) => (
                      <motion.div
                        key={item.key}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                      >
                        <div>
                          <p className="font-medium text-slate-900">{item.label}</p>
                          <p className="text-sm text-slate-500">{item.description}</p>
                        </div>
                        <button
                          onClick={() => toggleNotification(item.key as keyof typeof notifications)}
                          className="p-1"
                        >
                          {notifications[item.key as keyof typeof notifications] ? (
                            <ToggleRight className="w-10 h-10 text-green-500" />
                          ) : (
                            <ToggleLeft className="w-10 h-10 text-slate-400" />
                          )}
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-slate-900">{t('security')}</h2>

                  {/* Change Password */}
                  <div className="p-5 bg-slate-50 rounded-xl space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Lock className="w-5 h-5 text-slate-700" />
                      <h3 className="font-semibold text-slate-900">{t('changePassword')}</h3>
                    </div>
                    <p className="text-sm text-slate-500">{t('changePasswordDesc')}</p>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          {t('currentPassword')}
                        </label>
                        <div className="relative">
                          <input
                            type={showCurrentPassword ? 'text' : 'password'}
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            placeholder="Enter current password"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none pr-10"
                          />
                          <button
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                          >
                            {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          {t('newPassword')}
                        </label>
                        <div className="relative">
                          <input
                            type={showNewPassword ? 'text' : 'password'}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none pr-10"
                          />
                          <button
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                          >
                            {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          {t('confirmNewPassword')}
                        </label>
                        <div className="relative">
                          <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm new password"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none pr-10"
                          />
                          <button
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                          >
                            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <button className="flex items-center gap-2 px-5 py-2.5 bg-admin-primary text-white font-semibold rounded-xl hover:bg-admin-secondary transition-colors">
                      <Lock className="w-4 h-4" />
                      {t('updatePassword')}
                    </button>
                  </div>

                  {/* Two-Factor Authentication */}
                  <div className="p-5 bg-slate-50 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Smartphone className="w-5 h-5 text-slate-700" />
                          <h3 className="font-semibold text-slate-900">{t('twoFactor')}</h3>
                        </div>
                        <p className="text-sm text-slate-500">{t('twoFactorDesc')}</p>
                      </div>
                      <button
                        onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                        className="p-1"
                      >
                        {twoFactorEnabled ? (
                          <ToggleRight className="w-10 h-10 text-green-500" />
                        ) : (
                          <ToggleLeft className="w-10 h-10 text-slate-400" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Active Sessions */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Monitor className="w-5 h-5 text-slate-700" />
                      <h3 className="font-semibold text-slate-900">{t('activeSessions')}</h3>
                    </div>
                    <p className="text-sm text-slate-500 mb-4">{t('activeSessionsDesc')}</p>

                    {activeSessions.map((session, index) => {
                      const SessionIcon = session.icon;
                      return (
                        <motion.div
                          key={session.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              session.current ? 'bg-green-100' : 'bg-gray-100'
                            }`}>
                              <SessionIcon className={`w-5 h-5 ${
                                session.current ? 'text-green-600' : 'text-gray-500'
                              }`} />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-medium text-slate-900">{session.device}</p>
                                {session.current && (
                                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                                    {t('currentSession')}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-3 text-sm text-slate-500">
                                <span>{session.location}</span>
                                <span className="text-slate-300">|</span>
                                <span>{session.ip}</span>
                                <span className="text-slate-300">|</span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  {session.lastActive}
                                </span>
                              </div>
                            </div>
                          </div>
                          {!session.current && (
                            <button className="flex items-center gap-1.5 px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium">
                              <LogOut className="w-4 h-4" />
                              {t('revoke')}
                            </button>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
