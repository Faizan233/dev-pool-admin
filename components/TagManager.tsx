'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  X,
  Check,
  Package,
  AlertTriangle,
  ChevronDown,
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
  Wrench as Tool
} from 'lucide-react';
import {
  SystemTag,
  TagCategory,
  mockTags,
  availableIcons,
  availableColors
} from '@/lib/mockData';

// Icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bug, Droplet, Zap, Cloud, Settings, Filter, Flame, Lightbulb, Cpu, Waves,
  Shield, Square, Box, Infinity, ArrowRight, Cog, Thermometer, Bot, Sparkles,
  Wrench, HardHat, Search, Star, Heart, Home, Package, Tool, AlertTriangle
};

interface TagManagerProps {
  initialTags?: SystemTag[];
}

export default function TagManager({ initialTags = mockTags }: TagManagerProps) {
  const t = useTranslations('tags');
  const tCommon = useTranslations('common');

  // State
  const [tags, setTags] = useState<SystemTag[]>(initialTags);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TagCategory | 'all'>('all');
  const [editingTag, setEditingTag] = useState<SystemTag | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // New/Edit tag form state
  const [formData, setFormData] = useState({
    name: '',
    displayName: '',
    category: 'issue' as TagCategory,
    icon: 'Bug',
    color: '#3B82F6'
  });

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

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  };

  const handleCreateTag = () => {
    const newTag: SystemTag = {
      id: `tag-${Date.now()}`,
      name: formData.name,
      slug: generateSlug(formData.name),
      displayName: formData.displayName,
      category: formData.category,
      icon: formData.icon,
      color: formData.color,
      usageCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    setTags([...tags, newTag]);
    setIsCreating(false);
    resetForm();
  };

  const handleUpdateTag = () => {
    if (!editingTag) return;

    setTags(tags.map(tag =>
      tag.id === editingTag.id
        ? {
            ...tag,
            name: formData.name,
            slug: generateSlug(formData.name),
            displayName: formData.displayName,
            category: formData.category,
            icon: formData.icon,
            color: formData.color,
            updatedAt: new Date().toISOString().split('T')[0]
          }
        : tag
    ));
    setEditingTag(null);
    resetForm();
  };

  const handleDeleteTag = (tagId: string) => {
    setTags(tags.filter(tag => tag.id !== tagId));
    setDeleteConfirm(null);
  };

  const startEditing = (tag: SystemTag) => {
    setEditingTag(tag);
    setFormData({
      name: tag.name,
      displayName: tag.displayName,
      category: tag.category,
      icon: tag.icon,
      color: tag.color
    });
    setIsCreating(false);
  };

  const startCreating = () => {
    setIsCreating(true);
    setEditingTag(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      displayName: '',
      category: 'issue',
      icon: 'Bug',
      color: '#3B82F6'
    });
  };

  const closeModal = () => {
    setIsCreating(false);
    setEditingTag(null);
    resetForm();
  };

  const renderIcon = (iconName: string, className?: string) => {
    const IconComponent = iconMap[iconName] || Package;
    return <IconComponent className={className} />;
  };

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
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
        <button
          onClick={startCreating}
          className="flex items-center gap-2 px-4 py-2.5 bg-admin-primary text-white rounded-lg hover:bg-admin-secondary transition-colors"
        >
          <Plus className="w-5 h-5" />
          {t('createTag')}
        </button>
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
                        onEdit={() => startEditing(tag)}
                        onDelete={() => setDeleteConfirm(tag.id)}
                        t={t}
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
                  onEdit={() => startEditing(tag)}
                  onDelete={() => setDeleteConfirm(tag.id)}
                  t={t}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {(isCreating || editingTag) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl shadow-xl w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="font-semibold text-lg">
                  {editingTag ? t('editTag') : t('createTag')}
                </h2>
                <button onClick={closeModal} className="p-1 hover:bg-gray-100 rounded">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('tagName')}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-admin-primary"
                    placeholder="algae"
                  />
                </div>

                {/* Display Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('displayName')}
                  </label>
                  <input
                    type="text"
                    value={formData.displayName}
                    onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-admin-primary"
                    placeholder="Algae Growth"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('category')}
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as TagCategory })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-admin-primary"
                  >
                    {categories.filter(c => c.id !== 'all').map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                {/* Icon */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('icon')}
                  </label>
                  <div className="flex flex-wrap gap-2 p-3 border border-gray-300 rounded-lg max-h-32 overflow-y-auto">
                    {availableIcons.map(icon => (
                      <button
                        key={icon}
                        onClick={() => setFormData({ ...formData, icon })}
                        className={`p-2 rounded-lg transition-colors ${
                          formData.icon === icon
                            ? 'bg-admin-primary text-white'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        {renderIcon(icon, 'w-5 h-5')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Color
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableColors.map(color => (
                      <button
                        key={color}
                        onClick={() => setFormData({ ...formData, color })}
                        className={`w-8 h-8 rounded-lg transition-transform ${
                          formData.color === color ? 'ring-2 ring-offset-2 ring-admin-primary scale-110' : ''
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Preview */}
                <div className="pt-4 border-t border-gray-200">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preview</label>
                  <div
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg"
                    style={{ backgroundColor: `${formData.color}20`, color: formData.color }}
                  >
                    {renderIcon(formData.icon, 'w-4 h-4')}
                    <span className="font-medium">{formData.displayName || 'Tag Name'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {tCommon('cancel')}
                </button>
                <button
                  onClick={editingTag ? handleUpdateTag : handleCreateTag}
                  disabled={!formData.name || !formData.displayName}
                  className="px-4 py-2 bg-admin-primary text-white rounded-lg hover:bg-admin-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  {editingTag ? tCommon('update') : tCommon('create')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl shadow-xl w-full max-w-md p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 text-red-600 mb-4">
                <AlertTriangle className="w-6 h-6" />
                <h2 className="font-semibold text-lg">{t('deleteTag')}</h2>
              </div>
              <p className="text-gray-600 mb-6">{t('deleteConfirm')}</p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {tCommon('cancel')}
                </button>
                <button
                  onClick={() => handleDeleteTag(deleteConfirm)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  {tCommon('delete')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Tag Card Component
interface TagCardProps {
  tag: SystemTag;
  renderIcon: (name: string, className?: string) => React.ReactNode;
  onEdit: () => void;
  onDelete: () => void;
  t: (key: string) => string;
}

function TagCard({ tag, renderIcon, onEdit, onDelete, t }: TagCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group relative flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all"
      style={{ backgroundColor: `${tag.color}10` }}
    >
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
        <button
          onClick={onEdit}
          className="p-1.5 bg-white rounded hover:bg-gray-100 transition-colors shadow-sm"
        >
          <Edit2 className="w-3.5 h-3.5 text-gray-600" />
        </button>
        <button
          onClick={onDelete}
          className="p-1.5 bg-white rounded hover:bg-red-50 transition-colors shadow-sm"
        >
          <Trash2 className="w-3.5 h-3.5 text-red-600" />
        </button>
      </div>
    </motion.div>
  );
}
