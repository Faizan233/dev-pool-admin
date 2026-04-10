'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  ArrowLeft,
  Wrench,
  Type,
  DollarSign,
  Clock,
  Tag,
  User,
  Check,
  ToggleLeft,
  ToggleRight,
  Layers,
  Loader2,
  Info
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockProviders, SYSTEM_TAGS } from '@/lib/mockData';

const SERVICE_CATEGORIES = [
  'Maintenance',
  'Repair',
  'Construction',
  'Chemical',
  'Inspection',
  'Emergency',
];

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
  active: boolean;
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
    return {
      id: `${provider.id}-${service.id}`,
      name: service.name,
      description: service.description,
      price: service.price,
      duration: service.duration,
      category,
      providerId: provider.id,
      providerName: provider.name,
      active: true,
      tags: getTagsForCategory(category),
    };
  })
);

export default function EditServicePage() {
  const router = useRouter();
  const params = useParams();
  const serviceId = params.id as string;
  const t = useTranslations('services');
  const tCommon = useTranslations('common');

  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Maintenance',
    price: '',
    duration: '',
    providerId: '',
    active: true,
  });

  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    const found = allServices.find(s => s.id === serviceId);
    if (found) {
      setFormData({
        name: found.name,
        description: found.description,
        category: found.category,
        price: found.price.toString(),
        duration: found.duration,
        providerId: found.providerId,
        active: found.active,
      });
      setSelectedTags(found.tags);
    }
    setLoading(false);
  }, [serviceId]);

  const toggleTag = (tagId: string) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(t => t !== tagId)
        : [...prev, tagId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updating service:', {
      id: serviceId,
      ...formData,
      price: parseFloat(formData.price),
      tags: selectedTags,
    });
    router.push(`/services/${serviceId}`);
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

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <button
            onClick={() => router.push(`/services/${serviceId}`)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {tCommon('back')} {t('backToDetailLabel')}
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-admin-primary/10 rounded-xl flex items-center justify-center">
              <Wrench className="w-6 h-6 text-admin-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t('editService')}</h1>
              <p className="text-gray-600">{t('editServiceSubtitle')}</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-900 mb-1">{t('editingService')}</p>
              <p className="text-sm text-amber-700">
                {t('editingServiceDesc', { id: serviceId })}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-xl border border-gray-200 overflow-hidden"
        >
          {/* Service Info */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Type className="w-5 h-5 text-admin-primary" />
              {t('sections.serviceInfo')}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('fields.name')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  placeholder={t('placeholders.name')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('fields.description')} <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none resize-none"
                  placeholder={t('placeholders.description')}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('fields.category')} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none bg-white appearance-none"
                  >
                    {SERVICE_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <Layers className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Duration */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-admin-primary" />
              {t('sections.pricing')}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('fields.basePrice')} (USD) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('fields.duration')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  placeholder={t('placeholders.duration')}
                />
              </div>
            </div>
          </div>

          {/* Provider Assignment */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-admin-primary" />
              {t('sections.provider')}
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('fields.assignProvider')} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  required
                  value={formData.providerId}
                  onChange={(e) => setFormData({ ...formData, providerId: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none bg-white appearance-none"
                >
                  <option value="">{t('placeholders.selectProvider')}</option>
                  {mockProviders.map(provider => (
                    <option key={provider.id} value={provider.id}>
                      {provider.name} - {provider.location} ({provider.rating} rating)
                    </option>
                  ))}
                </select>
                <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Tag className="w-5 h-5 text-admin-primary" />
              {t('sections.tags')}
            </h2>
            <div className="flex flex-wrap gap-2 p-3 border border-gray-200 rounded-xl max-h-48 overflow-y-auto">
              {SYSTEM_TAGS.map(tag => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => toggleTag(tag.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    selectedTags.includes(tag.id)
                      ? 'bg-admin-primary text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span>{tag.icon}</span>
                  <span className="font-medium">{tag.displayName}</span>
                </button>
              ))}
            </div>
            {selectedTags.length > 0 && (
              <p className="text-xs text-gray-500 mt-2">
                {selectedTags.length} tag{selectedTags.length > 1 ? 's' : ''} selected
              </p>
            )}
          </div>

          {/* Active Toggle */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('sections.status')}</h2>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, active: !formData.active })}
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors w-full"
            >
              {formData.active ? (
                <ToggleRight className="w-8 h-8 text-green-500" />
              ) : (
                <ToggleLeft className="w-8 h-8 text-gray-400" />
              )}
              <div className="text-left">
                <p className="font-medium text-gray-900">
                  {formData.active ? t('active') : t('inactive')}
                </p>
                <p className="text-sm text-gray-500">
                  {formData.active ? t('activeDesc') : t('inactiveDesc')}
                </p>
              </div>
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 p-6 bg-gray-50">
            <button
              type="button"
              onClick={() => router.push(`/services/${serviceId}`)}
              className="px-6 py-2.5 text-gray-700 font-medium hover:bg-gray-200 rounded-xl transition-colors"
            >
              {tCommon('cancel')}
            </button>
            <button
              type="submit"
              disabled={!formData.name || !formData.price || !formData.duration || !formData.providerId}
              className="px-6 py-2.5 bg-admin-primary text-white font-semibold rounded-xl hover:bg-admin-secondary transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Check className="w-5 h-5" />
              {tCommon('save')}
            </button>
          </div>
        </motion.form>
      </div>
    </DashboardLayout>
  );
}
