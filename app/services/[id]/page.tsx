'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  ArrowLeft,
  Wrench,
  Star,
  MapPin,
  Clock,
  DollarSign,
  Tag,
  Edit2,
  Trash2,
  ToggleLeft,
  ToggleRight,
  User,
  TrendingUp,
  CalendarCheck,
  Loader2,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ExternalLink
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockProviders, SYSTEM_TAGS } from '@/lib/mockData';

// Build a flat list of all services across all providers
interface PlatformService {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: string;
  providerId: string;
  providerName: string;
  providerRating: number;
  providerLocation: string;
  active: boolean;
  bookingsCount: number;
  revenue: number;
  rating: number;
  tags: string[];
}

function getCategoryFromService(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('clean') || lower.includes('maintenance') || lower.includes('balance') || lower.includes('filter') || lower.includes('testing') || lower.includes('service') || lower.includes('management') || lower.includes('prep')) return 'Maintenance';
  if (lower.includes('build') || lower.includes('construction') || lower.includes('design') || lower.includes('pool') && (lower.includes('combo') || lower.includes('deck') || lower.includes('ground') || lower.includes('fiberglass') || lower.includes('concrete') || lower.includes('renovation') || lower.includes('premium'))) return 'Construction';
  if (lower.includes('repair') || lower.includes('heater') || lower.includes('replacement') || lower.includes('conversion')) return 'Repair';
  if (lower.includes('treatment') || lower.includes('algae') || lower.includes('chemical') || lower.includes('shock')) return 'Chemical';
  if (lower.includes('inspect')) return 'Inspection';
  if (lower.includes('emergency') || lower.includes('urgent')) return 'Emergency';
  return 'Other';
}

function getTagsForCategory(category: string): string[] {
  const tagMap: Record<string, string[]> = {
    Maintenance: ['maintenance', 'cleaning', 'filtration'],
    Construction: ['in-ground', 'premium', 'professional-grade'],
    Repair: ['repair', 'equipment-repair'],
    Chemical: ['chemical', 'ph-balance', 'algae'],
    Inspection: ['maintenance', 'safety'],
    Emergency: ['repair', 'equipment-repair'],
  };
  return tagMap[category] || ['maintenance'];
}

const allServices: PlatformService[] = mockProviders.flatMap((provider) =>
  provider.services.map((service) => {
    const category = getCategoryFromService(service.name);
    const bookings = Math.floor(Math.random() * 50) + 5;
    return {
      id: `${provider.id}-${service.id}`,
      name: service.name,
      description: service.description,
      price: service.price,
      duration: service.duration,
      category,
      providerId: provider.id,
      providerName: provider.name,
      providerRating: provider.rating,
      providerLocation: provider.location,
      active: true,
      bookingsCount: bookings,
      revenue: bookings * service.price,
      rating: Math.round((4 + Math.random()) * 10) / 10,
      tags: getTagsForCategory(category),
    };
  })
);

const categoryColors: Record<string, string> = {
  Maintenance: 'bg-blue-100 text-blue-700',
  Construction: 'bg-purple-100 text-purple-700',
  Repair: 'bg-orange-100 text-orange-700',
  Chemical: 'bg-green-100 text-green-700',
  Inspection: 'bg-cyan-100 text-cyan-700',
  Emergency: 'bg-red-100 text-red-700',
  Other: 'bg-gray-100 text-gray-700',
};

export default function ServiceDetailPage() {
  const router = useRouter();
  const params = useParams();
  const serviceId = params.id as string;
  const t = useTranslations('services');
  const tCommon = useTranslations('common');

  const [loading, setLoading] = useState(true);
  const [service, setService] = useState<PlatformService | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const found = allServices.find(s => s.id === serviceId);
    setService(found || null);
    setLoading(false);
  }, [serviceId]);

  const toggleActive = () => {
    if (service) {
      setService({ ...service, active: !service.active });
    }
  };

  const handleDelete = () => {
    console.log('Deleting service:', serviceId);
    router.push('/services');
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 text-admin-primary animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (!service) {
    return (
      <DashboardLayout>
        <div className="max-w-3xl mx-auto text-center py-16">
          <Wrench className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">{t('serviceNotFound')}</h2>
          <p className="text-gray-500 mb-6">{t('serviceNotFoundDesc')}</p>
          <button
            onClick={() => router.push('/services')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-admin-primary text-white rounded-lg hover:bg-admin-secondary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backToServices')}
          </button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back link */}
        <button
          onClick={() => router.push('/services')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToServices')}
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-admin-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Wrench className="w-7 h-7 text-admin-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{service.name}</h1>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${categoryColors[service.category] || categoryColors.Other}`}>
                    {service.category}
                  </span>
                  {service.active ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      <CheckCircle className="w-3 h-3" />
                      {t('active')}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                      <XCircle className="w-3 h-3" />
                      {t('inactive')}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => router.push(`/services/${serviceId}/edit`)}
                className="flex items-center gap-2 px-4 py-2 bg-admin-primary text-white rounded-lg hover:bg-admin-secondary transition-colors"
              >
                <Edit2 className="w-4 h-4" />
                {tCommon('edit')}
              </button>
              <button
                onClick={toggleActive}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  service.active
                    ? 'bg-orange-50 text-orange-700 hover:bg-orange-100'
                    : 'bg-green-50 text-green-700 hover:bg-green-100'
                }`}
              >
                {service.active ? (
                  <>
                    <ToggleLeft className="w-4 h-4" />
                    {t('deactivate')}
                  </>
                ) : (
                  <>
                    <ToggleRight className="w-4 h-4" />
                    {t('activate')}
                  </>
                )}
              </button>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                {tCommon('delete')}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Delete Confirmation */}
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 border border-red-200 rounded-xl p-4"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-900 mb-1">{t('deleteConfirmTitle')}</p>
                <p className="text-sm text-red-700 mb-3">{t('deleteConfirmDesc')}</p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDelete}
                    className="px-4 py-1.5 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
                  >
                    {t('confirmDelete')}
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-4 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {tCommon('cancel')}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: t('detail.totalBookings'), value: service.bookingsCount, icon: CalendarCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: t('detail.revenue'), value: `$${service.revenue.toLocaleString()}`, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
            { label: t('detail.rating'), value: service.rating.toFixed(1), icon: Star, color: 'text-amber-600', bg: 'bg-amber-50' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl border border-gray-200 p-4"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column: Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-3">{t('detail.description')}</h2>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>

            {/* Pricing & Duration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('detail.pricing')}</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500">{t('detail.basePrice')}</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">${service.price.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500">{t('detail.duration')}</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{service.duration}</p>
                </div>
              </div>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Tag className="w-5 h-5 text-admin-primary" />
                {t('detail.tags')}
              </h2>
              <div className="flex flex-wrap gap-2">
                {service.tags.map(tagId => {
                  const tag = SYSTEM_TAGS.find(t => t.id === tagId);
                  return (
                    <span
                      key={tagId}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm"
                    >
                      {tag && <span>{tag.icon}</span>}
                      <span className="font-medium">{tag?.displayName || tagId}</span>
                    </span>
                  );
                })}
                {service.tags.length === 0 && (
                  <p className="text-gray-400 text-sm">{t('detail.noTags')}</p>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right column: Provider Info */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-admin-primary" />
                {t('detail.providerInfo')}
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{t('detail.providerName')}</p>
                  <p className="font-semibold text-gray-900">{service.providerName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">{t('detail.providerRating')}</p>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="font-semibold text-gray-900">{service.providerRating}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">{t('detail.providerLocation')}</p>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900">{service.providerLocation}</span>
                  </div>
                </div>
                <button
                  onClick={() => router.push(`/users/${service.providerId}`)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 mt-2 border border-admin-primary text-admin-primary rounded-lg hover:bg-admin-primary/5 transition-colors text-sm font-medium"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t('detail.viewProvider')}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
