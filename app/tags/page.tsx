'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Tags,
  Search,
  Plus,
  Edit2,
  Trash2,
  ChevronDown,
  Package,
  AlertTriangle,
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
  Star,
  Heart,
  Home,
  Wrench as Tool,
  X
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { SystemTag, TagCategory, mockTags } from '@/lib/mockData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bug, Droplet, Zap, Cloud, Settings, Filter, Flame, Lightbulb, Cpu, Waves,
  Shield, Square, Box, Infinity, ArrowRight, Cog, Thermometer, Bot, Sparkles,
  Wrench, HardHat, Search, Star, Heart, Home, Package, Tool, AlertTriangle
};

export default function TagsPage() {
  const t = useTranslations('tags');
  const tCommon = useTranslations('common');

  const [tags, setTags] = useState<SystemTag[]>(mockTags);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TagCategory | 'all'>('all');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const categories: { id: TagCategory | 'all'; label: string }[] = [
    { id: 'all', label: t('allCategories') },
    { id: 'issue', label: t('categories.issue') },
    { id: 'feature', label: t('categories.feature') },
    { id: 'poolType', label: t('categories.poolType') },
    { id: 'equipment', label: t('categories.equipment') },
    { id: 'service', label: t('categories.service') }
  ];

  // Filter tags
  const filteredTags = useMemo(() => {
    return tags.filter(tag => {
      const matchesSearch = tag.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tag.displayName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || tag.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [tags, searchQuery, selectedCategory]);

  // Group tags by category
  const groupedTags = useMemo(() => {
    const groups: Record<TagCategory, SystemTag[]> = {
      issue: [],
      feature: [],
      poolType: [],
      equipment: [],
      service: []
    };

    filteredTags.forEach(tag => {
      groups[tag.category].push(tag);
    });

    return groups;
  }, [filteredTags]);

  const handleDeleteTag = (tagId: string) => {
    setTags(tags.filter(tag => tag.id !== tagId));
    setDeleteConfirm(null);
  };

  const renderIcon = (iconName: string, className?: string) => {
    const IconComponent = iconMap[iconName] || Package;
    return <IconComponent className={className} />;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Tags className="w-7 h-7 text-admin-primary" />
            {t('title')}
          </h1>
          <p className="text-gray-600 mt-1">{t('subtitle')}</p>
        </div>

        {/* Search, Filter & Create */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex-1 flex gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-admin-primary"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as TagCategory | 'all')}
                className="appearance-none pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-admin-primary bg-white"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Create Button */}
          <Link
            href="/tags/new"
            className="flex items-center gap-2 px-4 py-2.5 bg-admin-primary text-white rounded-lg hover:bg-admin-secondary transition-colors"
          >
            <Plus className="w-5 h-5" />
            {t('createTag')}
          </Link>
        </div>

        {/* Tags Display */}
        {selectedCategory === 'all' ? (
          // Grouped view
          <div className="space-y-6">
            {(Object.entries(groupedTags) as [TagCategory, SystemTag[]][]).map(([category, categoryTags]) => {
              if (categoryTags.length === 0) return null;
              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl border border-gray-200"
                >
                  <div className="p-4 border-b border-gray-200">
                    <h2 className="font-semibold text-gray-900">
                      {t(`categories.${category}`)}
                      <span className="ml-2 text-sm font-normal text-gray-500">
                        ({categoryTags.length})
                      </span>
                    </h2>
                  </div>
                  <div className="p-4">
                    <div className="flex flex-wrap gap-3">
                      {categoryTags.map(tag => (
                        <TagCard
                          key={tag.id}
                          tag={tag}
                          renderIcon={renderIcon}
                          deleteConfirm={deleteConfirm}
                          onDeleteRequest={() => setDeleteConfirm(tag.id)}
                          onDeleteCancel={() => setDeleteConfirm(null)}
                          onDeleteConfirm={() => handleDeleteTag(tag.id)}
                          t={t}
                          tCommon={tCommon}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          // Flat view for single category
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-gray-200 p-4"
          >
            {filteredTags.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                {t('noTags')}
              </div>
            ) : (
              <div className="flex flex-wrap gap-3">
                {filteredTags.map(tag => (
                  <TagCard
                    key={tag.id}
                    tag={tag}
                    renderIcon={renderIcon}
                    deleteConfirm={deleteConfirm}
                    onDeleteRequest={() => setDeleteConfirm(tag.id)}
                    onDeleteCancel={() => setDeleteConfirm(null)}
                    onDeleteConfirm={() => handleDeleteTag(tag.id)}
                    t={t}
                    tCommon={tCommon}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}

// Tag Card Component with inline delete confirmation
interface TagCardProps {
  tag: SystemTag;
  renderIcon: (name: string, className?: string) => React.ReactNode;
  deleteConfirm: string | null;
  onDeleteRequest: () => void;
  onDeleteCancel: () => void;
  onDeleteConfirm: () => void;
  t: (key: string) => string;
  tCommon: (key: string) => string;
}

function TagCard({ tag, renderIcon, deleteConfirm, onDeleteRequest, onDeleteCancel, onDeleteConfirm, t, tCommon }: TagCardProps) {
  const isDeleting = deleteConfirm === tag.id;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`group relative flex items-center gap-2 px-3 py-2 rounded-lg border transition-all ${
        isDeleting
          ? 'border-red-300 bg-red-50 shadow-sm'
          : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
      }`}
      style={!isDeleting ? { backgroundColor: `${tag.color}10` } : undefined}
    >
      {isDeleting ? (
        // Inline delete confirmation
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
          <span className="text-sm text-red-700 font-medium whitespace-nowrap">Delete?</span>
          <button
            onClick={onDeleteConfirm}
            className="px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors font-medium"
          >
            {tCommon('confirm')}
          </button>
          <button
            onClick={onDeleteCancel}
            className="p-1 hover:bg-red-100 rounded transition-colors"
          >
            <X className="w-4 h-4 text-red-600" />
          </button>
        </div>
      ) : (
        <>
          <div
            className="p-1.5 rounded"
            style={{ backgroundColor: `${tag.color}20`, color: tag.color }}
          >
            {renderIcon(tag.icon, 'w-4 h-4')}
          </div>
          <div>
            <p className="font-medium text-gray-900 text-sm">{tag.displayName}</p>
            <p className="text-xs text-gray-500">
              {tag.usageCount} {t('products')}
            </p>
          </div>

          {/* Actions */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <Link
              href={`/tags/${tag.id}/edit`}
              className="p-1.5 bg-white rounded hover:bg-gray-100 transition-colors shadow-sm"
            >
              <Edit2 className="w-3.5 h-3.5 text-gray-600" />
            </Link>
            <button
              onClick={onDeleteRequest}
              className="p-1.5 bg-white rounded hover:bg-red-50 transition-colors shadow-sm"
            >
              <Trash2 className="w-3.5 h-3.5 text-red-600" />
            </button>
          </div>
        </>
      )}
    </motion.div>
  );
}
