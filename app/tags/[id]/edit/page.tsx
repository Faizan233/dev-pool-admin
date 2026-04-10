'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  ArrowLeft,
  Tags,
  Type,
  Hash,
  Palette,
  Check,
  Package,
  Loader2,
  Bug,
  Droplet,
  Zap,
  Cloud,
  Settings,
  Filter,
  Flame,
  Lightbulb,
  Cpu,
  Waves,
  Shield,
  Square,
  Box,
  Infinity,
  ArrowRight,
  Cog,
  Thermometer,
  Bot,
  Sparkles,
  Wrench,
  HardHat,
  Search,
  Star,
  Heart,
  Home,
  AlertTriangle,
  Wrench as Tool,
  Eye,
  Info
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import {
  mockTags,
  availableIcons,
  availableColors,
  TagCategory
} from '@/lib/mockData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bug, Droplet, Zap, Cloud, Settings, Filter, Flame, Lightbulb, Cpu, Waves,
  Shield, Square, Box, Infinity, ArrowRight, Cog, Thermometer, Bot, Sparkles,
  Wrench, HardHat, Search, Star, Heart, Home, Package, Tool, AlertTriangle
};

const categories: { id: TagCategory; label: string; translationKey: string }[] = [
  { id: 'issue', label: 'Issue Tags', translationKey: 'categories.issue' },
  { id: 'feature', label: 'Feature Tags', translationKey: 'categories.feature' },
  { id: 'poolType', label: 'Pool Type Tags', translationKey: 'categories.poolType' },
  { id: 'equipment', label: 'Equipment Tags', translationKey: 'categories.equipment' },
  { id: 'service', label: 'Service Tags', translationKey: 'categories.service' }
];

export default function EditTagPage() {
  const router = useRouter();
  const params = useParams();
  const tagId = params.id as string;
  const t = useTranslations('tags');
  const tCommon = useTranslations('common');

  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    displayName: '',
    slug: '',
    category: 'issue' as TagCategory,
    icon: 'Bug',
    color: '#3B82F6'
  });

  useEffect(() => {
    // In real app, fetch from API
    const tag = mockTags.find(t => t.id === tagId);
    if (tag) {
      setFormData({
        name: tag.name,
        displayName: tag.displayName,
        slug: tag.slug,
        category: tag.category,
        icon: tag.icon,
        color: tag.color
      });
    }
    setLoading(false);
  }, [tagId]);

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  };

  const handleNameChange = (value: string) => {
    setFormData({
      ...formData,
      name: value,
      slug: generateSlug(value)
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updating tag:', { id: tagId, ...formData });
    router.push('/tags');
  };

  const renderIcon = (iconName: string, className?: string) => {
    const IconComponent = iconMap[iconName] || Package;
    return <IconComponent className={className} />;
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
            onClick={() => router.push('/tags')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {tCommon('back')} to {t('title')}
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-admin-primary/10 rounded-xl flex items-center justify-center">
              <Tags className="w-6 h-6 text-admin-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t('editTag')}</h1>
              <p className="text-gray-600">Update tag configuration</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-900 mb-1">Careful with Changes</p>
              <p className="text-sm text-amber-700">
                Modifying a tag may affect products and services that currently use it.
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
          {/* Tag Name & Display Name */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Type className="w-5 h-5 text-admin-primary" />
              Basic Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('tagName')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  placeholder="e.g., algae"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('displayName')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.displayName}
                  onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  placeholder="e.g., Algae Growth"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <Hash className="w-4 h-4" />
                  {t('tagSlug')}
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-500 outline-none"
                  placeholder="auto-generated-from-name"
                />
                <p className="text-xs text-gray-500 mt-1.5">
                  Auto-generated from the tag name
                </p>
              </div>
            </div>
          </div>

          {/* Category */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Filter className="w-5 h-5 text-admin-primary" />
              {t('category')}
            </h2>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as TagCategory })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none bg-white"
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{t(cat.translationKey)}</option>
              ))}
            </select>
          </div>

          {/* Icon */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-admin-primary" />
              {t('icon')}
            </h2>
            <div className="flex flex-wrap gap-2 p-3 border border-gray-200 rounded-xl max-h-40 overflow-y-auto">
              {availableIcons.map(icon => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setFormData({ ...formData, icon })}
                  className={`p-2.5 rounded-lg transition-colors ${
                    formData.icon === icon
                      ? 'bg-admin-primary text-white shadow-md'
                      : 'hover:bg-gray-100 text-gray-600'
                  }`}
                  title={icon}
                >
                  {renderIcon(icon, 'w-5 h-5')}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Selected: <span className="font-medium text-gray-700">{formData.icon}</span>
            </p>
          </div>

          {/* Color */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Palette className="w-5 h-5 text-admin-primary" />
              Color
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {availableColors.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setFormData({ ...formData, color })}
                  className={`w-9 h-9 rounded-lg transition-transform ${
                    formData.color === color ? 'ring-2 ring-offset-2 ring-admin-primary scale-110' : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Eye className="w-5 h-5 text-admin-primary" />
              Preview
            </h2>
            <div
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg"
              style={{ backgroundColor: `${formData.color}20`, color: formData.color }}
            >
              {renderIcon(formData.icon, 'w-5 h-5')}
              <span className="font-medium text-base">{formData.displayName || 'Tag Name'}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 p-6 bg-gray-50">
            <button
              type="button"
              onClick={() => router.push('/tags')}
              className="px-6 py-2.5 text-gray-700 font-medium hover:bg-gray-200 rounded-xl transition-colors"
            >
              {tCommon('cancel')}
            </button>
            <button
              type="submit"
              disabled={!formData.name || !formData.displayName}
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
