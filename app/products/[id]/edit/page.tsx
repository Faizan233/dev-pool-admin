'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  ArrowLeft,
  Package,
  Type,
  DollarSign,
  Boxes,
  Award,
  Wrench,
  Tag,
  Image as ImageIcon,
  Check,
  Plus,
  X,
  Star,
  TrendingUp,
  Sparkles,
  Zap,
  Loader2,
  Info
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import {
  mockMarketplaceProducts,
  equipmentCategories,
  SYSTEM_TAGS,
  EquipmentCategory
} from '@/lib/mockData';

interface SpecEntry {
  key: string;
  value: string;
}

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;
  const t = useTranslations('products');
  const tCommon = useTranslations('common');

  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    description: '',
    price: '',
    originalPrice: '',
    category: 'heating' as EquipmentCategory,
    stockQuantity: '',
    deliveryDays: '',
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    isOnSale: false,
    imageUrl: '',
  });

  const [specifications, setSpecifications] = useState<SpecEntry[]>([
    { key: '', value: '' }
  ]);

  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    const product = mockMarketplaceProducts.find(p => p.id === productId);
    if (product) {
      setFormData({
        name: product.name,
        brand: product.brand,
        description: product.description,
        price: product.price.toString(),
        originalPrice: product.originalPrice?.toString() || '',
        category: product.category,
        stockQuantity: product.stockQuantity?.toString() || '0',
        deliveryDays: product.deliveryDays?.toString() || '',
        isFeatured: product.isFeatured || false,
        isBestSeller: product.isBestSeller || false,
        isNewArrival: product.isNewArrival || false,
        isOnSale: product.isOnSale || false,
        imageUrl: product.images[0] || '',
      });

      const specs = Object.entries(product.specifications).map(([key, value]) => ({
        key,
        value,
      }));
      setSpecifications(specs.length > 0 ? specs : [{ key: '', value: '' }]);

      setSelectedTags(product.tags);
    }
    setLoading(false);
  }, [productId]);

  const handleAddSpec = () => {
    setSpecifications([...specifications, { key: '', value: '' }]);
  };

  const handleRemoveSpec = (index: number) => {
    setSpecifications(specifications.filter((_, i) => i !== index));
  };

  const handleSpecChange = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...specifications];
    updated[index][field] = value;
    setSpecifications(updated);
  };

  const toggleTag = (tagId: string) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(t => t !== tagId)
        : [...prev, tagId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const specsObj: Record<string, string> = {};
    specifications.forEach(s => {
      if (s.key.trim() && s.value.trim()) {
        specsObj[s.key.trim()] = s.value.trim();
      }
    });
    console.log('Updating product:', {
      id: productId,
      ...formData,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
      stockQuantity: parseInt(formData.stockQuantity) || 0,
      deliveryDays: parseInt(formData.deliveryDays) || 0,
      specifications: specsObj,
      tags: selectedTags,
    });
    router.push('/products');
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
            onClick={() => router.push('/products')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {tCommon('back')} to {t('title')}
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-admin-primary/10 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-admin-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t('editProduct')}</h1>
              <p className="text-gray-600">{t('editProductSubtitle')}</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-900 mb-1">Editing Product</p>
              <p className="text-sm text-amber-700">
                Changes will affect the marketplace listing immediately. Product ID: {productId}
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
          {/* Product Info */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Type className="w-5 h-5 text-admin-primary" />
              {t('sections.productInfo')}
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
                  placeholder="e.g., Heat Pump Pro 500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('fields.brand')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  placeholder="e.g., AquaTherm"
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
                  placeholder="Product description..."
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('fields.category')} <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as EquipmentCategory })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none bg-white"
                >
                  {equipmentCategories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.icon} {cat.name} - {cat.description}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-admin-primary" />
              {t('sections.pricing')}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('fields.price')} (EUR) <span className="text-red-500">*</span>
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
                  {t('fields.originalPrice')} (EUR)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.originalPrice}
                  onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  placeholder="0.00 (for discounts)"
                />
              </div>
            </div>
          </div>

          {/* Stock & Delivery */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Boxes className="w-5 h-5 text-admin-primary" />
              {t('sections.stock')}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('fields.stockQuantity')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.stockQuantity}
                  onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t('fields.deliveryDays')}
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.deliveryDays}
                  onChange={(e) => setFormData({ ...formData, deliveryDays: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  placeholder="3"
                />
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-admin-primary" />
              {t('sections.badges')}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="w-4 h-4 text-admin-primary rounded focus:ring-admin-primary"
                />
                <Star className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium text-gray-700">{t('featured')}</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="checkbox"
                  checked={formData.isBestSeller}
                  onChange={(e) => setFormData({ ...formData, isBestSeller: e.target.checked })}
                  className="w-4 h-4 text-admin-primary rounded focus:ring-admin-primary"
                />
                <TrendingUp className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-gray-700">{t('bestSeller')}</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="checkbox"
                  checked={formData.isNewArrival}
                  onChange={(e) => setFormData({ ...formData, isNewArrival: e.target.checked })}
                  className="w-4 h-4 text-admin-primary rounded focus:ring-admin-primary"
                />
                <Sparkles className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-gray-700">{t('newArrival')}</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="checkbox"
                  checked={formData.isOnSale}
                  onChange={(e) => setFormData({ ...formData, isOnSale: e.target.checked })}
                  className="w-4 h-4 text-admin-primary rounded focus:ring-admin-primary"
                />
                <Zap className="w-4 h-4 text-red-500" />
                <span className="text-sm font-medium text-gray-700">{t('onSale')}</span>
              </label>
            </div>
          </div>

          {/* Specifications */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-admin-primary" />
              {t('sections.specifications')}
            </h2>
            <div className="space-y-3">
              {specifications.map((spec, index) => (
                <div key={index} className="flex items-center gap-3">
                  <input
                    type="text"
                    value={spec.key}
                    onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
                    className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                    placeholder={t('fields.specKey')}
                  />
                  <input
                    type="text"
                    value={spec.value}
                    onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                    className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                    placeholder={t('fields.specValue')}
                  />
                  {specifications.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSpec(index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title={t('actions.removeSpec')}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddSpec}
                className="flex items-center gap-2 text-sm text-admin-primary hover:text-admin-secondary font-medium transition-colors"
              >
                <Plus className="w-4 h-4" />
                {t('actions.addSpec')}
              </button>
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

          {/* Image URL */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-admin-primary" />
              {t('sections.image')}
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('fields.imageUrl')}
              </label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                placeholder="https://example.com/image.jpg"
              />
              {formData.imageUrl && (
                <div className="mt-3 p-3 bg-gray-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-2">Preview:</p>
                  <img
                    src={formData.imageUrl}
                    alt="Product preview"
                    className="max-h-40 rounded-lg object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 p-6 bg-gray-50">
            <button
              type="button"
              onClick={() => router.push('/products')}
              className="px-6 py-2.5 text-gray-700 font-medium hover:bg-gray-200 rounded-xl transition-colors"
            >
              {tCommon('cancel')}
            </button>
            <button
              type="submit"
              disabled={!formData.name || !formData.brand || !formData.price}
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
