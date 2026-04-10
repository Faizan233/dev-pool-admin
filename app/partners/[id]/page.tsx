'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Users,
  DollarSign,
  TrendingUp,
  MapPin,
  Calendar,
  Mail,
  Phone,
  Edit,
  Ban,
  CheckCircle,
  Trash2,
  Clock,
  Building,
  Percent,
  UserCheck,
  Target,
  Globe,
  Star
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockPartners, mockZones } from '@/lib/zonePartnerData';

export default function PartnerDetailPage() {
  const router = useRouter();
  const params = useParams();
  const t = useTranslations('partners');
  const tc = useTranslations('common');
  const partnerId = params.id as string;

  const partner = mockPartners.find(p => p.id === partnerId);
  const zone = mockZones.find(z => z.id === partner?.zoneId);

  const [showConfirmAction, setShowConfirmAction] = useState<string | null>(null);

  if (!partner) {
    return (
      <DashboardLayout>
        <div className="max-w-5xl mx-auto text-center py-12">
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-gray-900 mb-2">{t('partnerNotFound')}</h2>
          <p className="text-gray-500 mb-4">{t('partnerNotFoundMessage')}</p>
          <button
            onClick={() => router.push('/partners')}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            {t('backToPartners')}
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'inactive': return 'bg-gray-100 text-gray-700';
      case 'suspended': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'suspended': return <Ban className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  // Mock data for providers in the zone
  const zoneProviders = [
    { id: 'prov-1', name: 'AquaPro Services', rating: 4.8, jobs: 89, status: 'active' },
    { id: 'prov-2', name: 'PoolMaster Inc.', rating: 4.6, jobs: 67, status: 'active' },
    { id: 'prov-3', name: 'Blue Wave Tech', rating: 4.5, jobs: 54, status: 'active' },
    { id: 'prov-4', name: 'Clean Pool Co.', rating: 4.3, jobs: 42, status: 'active' },
    { id: 'prov-5', name: 'Pool Tech Pro', rating: 4.1, jobs: 38, status: 'inactive' }
  ];

  // Mock recent activity
  const recentActivity = [
    { id: 1, action: 'New provider onboarded', detail: 'AquaPro Services joined the zone', date: '2026-02-28', type: 'provider' },
    { id: 2, action: 'Commission earned', detail: '$1,250.00 from 5 completed orders', date: '2026-02-27', type: 'commission' },
    { id: 3, action: 'Lead converted', detail: 'Customer lead converted to order', date: '2026-02-26', type: 'lead' },
    { id: 4, action: 'Provider review', detail: 'Reviewed Blue Wave Tech performance', date: '2026-02-25', type: 'review' },
    { id: 5, action: 'Zone report submitted', detail: 'Monthly performance report for February', date: '2026-02-24', type: 'report' }
  ];

  // Commission structure
  const commission = {
    platformRate: 5,
    partnerRate: partner.commissionRate,
    providerRate: 100 - 5 - partner.commissionRate
  };

  const stats = [
    {
      label: t('detail.totalCommission'),
      value: `$${partner.totalEarnings.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      label: t('detail.providersManaged'),
      value: partner.providerCount.toString(),
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      label: t('detail.leadsConverted'),
      value: '127',
      icon: Target,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    },
    {
      label: t('detail.activeMonths'),
      value: Math.max(1, Math.round((new Date().getTime() - new Date(partner.joinedAt).getTime()) / (1000 * 60 * 60 * 24 * 30))).toString(),
      icon: Calendar,
      color: 'text-orange-600',
      bg: 'bg-orange-100'
    }
  ];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Back Button */}
        <button
          onClick={() => router.push('/partners')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToPartners')}
        </button>

        {/* Partner Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex items-start gap-4">
              <img
                src={partner.avatar}
                alt={partner.name}
                className="w-20 h-20 rounded-xl object-cover"
              />
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-2xl font-bold text-gray-900">{partner.name}</h1>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(partner.status)}`}>
                    {getStatusIcon(partner.status)}
                    {partner.status}
                  </span>
                </div>
                <div className="space-y-1.5 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    {partner.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    {partner.phone}
                  </div>
                  {zone && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      {zone.name}, {zone.region}
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {t('detail.joined', { date: new Date(partner.joinedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) })}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2">
                <Edit className="w-4 h-4" />
                {t('detail.edit')}
              </button>
              {partner.status === 'active' ? (
                <button
                  onClick={() => setShowConfirmAction('suspend')}
                  className="px-4 py-2 text-sm font-medium text-yellow-700 bg-yellow-100 hover:bg-yellow-200 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Ban className="w-4 h-4" />
                  {t('detail.suspend')}
                </button>
              ) : (
                <button
                  onClick={() => setShowConfirmAction('activate')}
                  className="px-4 py-2 text-sm font-medium text-green-700 bg-green-100 hover:bg-green-200 rounded-lg transition-colors flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  {t('detail.activate')}
                </button>
              )}
              <button
                onClick={() => setShowConfirmAction('remove')}
                className="px-4 py-2 text-sm font-medium text-red-700 bg-red-100 hover:bg-red-200 rounded-lg transition-colors flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                {t('detail.removeFromZone')}
              </button>
            </div>
          </div>

          {/* Confirmation Dialog */}
          {showConfirmAction && (
            <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
              <p className="text-sm font-medium text-yellow-900 mb-3">
                {showConfirmAction === 'suspend' && t('detail.confirmSuspend', { name: partner.name })}
                {showConfirmAction === 'activate' && t('detail.confirmActivate', { name: partner.name })}
                {showConfirmAction === 'remove' && t('detail.confirmRemove', { name: partner.name })}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    console.log(`${showConfirmAction} partner:`, partnerId);
                    setShowConfirmAction(null);
                  }}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg"
                >
                  {tc('confirm')}
                </button>
                <button
                  onClick={() => setShowConfirmAction(null)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg"
                >
                  {tc('cancel')}
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl border border-gray-200 p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Zone Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl border border-gray-200 p-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-purple-600" />
              {t('detail.zoneInformation')}
            </h2>
            {zone ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">{t('detail.zoneName')}</span>
                  <span className="text-sm font-medium text-gray-900">{zone.name}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">{t('detail.region')}</span>
                  <span className="text-sm font-medium text-gray-900">{zone.region}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">{t('detail.country')}</span>
                  <span className="text-sm font-medium text-gray-900">{zone.country}</span>
                </div>
                <div className="py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600 block mb-2">{t('detail.cities')}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {zone.cities.map(city => (
                      <span key={city} className="px-2.5 py-1 bg-purple-50 text-purple-700 rounded-lg text-xs font-medium">
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">{t('detail.providerCount')}</span>
                  <span className="text-sm font-medium text-gray-900">{zone.providerCount}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-600">{t('detail.customerCount')}</span>
                  <span className="text-sm font-medium text-gray-900">{zone.customerCount.toLocaleString()}</span>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <MapPin className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">{t('noZoneAssigned')}</p>
              </div>
            )}
          </motion.div>

          {/* Commission Structure */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-xl border border-gray-200 p-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Percent className="w-5 h-5 text-green-600" />
              {t('detail.commissionStructure')}
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 px-4 bg-blue-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">{t('detail.platformRate')}</span>
                </div>
                <span className="text-lg font-bold text-blue-600">{commission.platformRate}%</span>
              </div>
              <div className="flex items-center justify-between py-3 px-4 bg-purple-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-900">{t('detail.partnerRate')}</span>
                </div>
                <span className="text-lg font-bold text-purple-600">{commission.partnerRate}%</span>
              </div>
              <div className="flex items-center justify-between py-3 px-4 bg-green-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-900">{t('detail.providerRate')}</span>
                </div>
                <span className="text-lg font-bold text-green-600">{commission.providerRate}%</span>
              </div>

              <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-700">
                  <span className="font-medium">{t('detail.example')}</span> On a $10,000 order, platform earns{' '}
                  <span className="font-semibold text-blue-600">${(10000 * commission.platformRate / 100).toLocaleString()}</span>,{' '}
                  partner earns{' '}
                  <span className="font-semibold text-purple-600">${(10000 * commission.partnerRate / 100).toLocaleString()}</span>,{' '}
                  provider earns{' '}
                  <span className="font-semibold text-green-600">${(10000 * commission.providerRate / 100).toLocaleString()}</span>
                </p>
              </div>

              <div className="flex items-center justify-between py-2 border-t border-gray-100 pt-4">
                <span className="text-sm text-gray-600">{t('detail.pendingEarnings')}</span>
                <span className="text-sm font-bold text-orange-600">${partner.pendingEarnings.toLocaleString()}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Providers in Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl border border-gray-200 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              {t('detail.providersInZone')}
              <span className="text-sm font-normal text-gray-500">({zoneProviders.length})</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('detail.provider')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('detail.rating')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('detail.jobsCompleted')}</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('detail.status')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {zoneProviders.map((provider) => (
                  <tr key={provider.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-medium text-gray-900">{provider.name}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-medium text-gray-900">{provider.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{provider.jobs}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${
                        provider.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {provider.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            {t('detail.recentActivity')}
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  activity.type === 'provider' ? 'bg-blue-100' :
                  activity.type === 'commission' ? 'bg-green-100' :
                  activity.type === 'lead' ? 'bg-purple-100' :
                  activity.type === 'review' ? 'bg-yellow-100' :
                  'bg-gray-100'
                }`}>
                  {activity.type === 'provider' && <Users className="w-4 h-4 text-blue-600" />}
                  {activity.type === 'commission' && <DollarSign className="w-4 h-4 text-green-600" />}
                  {activity.type === 'lead' && <Target className="w-4 h-4 text-purple-600" />}
                  {activity.type === 'review' && <Star className="w-4 h-4 text-yellow-600" />}
                  {activity.type === 'report' && <TrendingUp className="w-4 h-4 text-gray-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.detail}</p>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {new Date(activity.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
