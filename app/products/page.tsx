'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Package,
  Search,
  Plus,
  Edit2,
  Star,
  ChevronDown,
  ShoppingBag,
  CheckCircle,
  XCircle,
  Award,
  DollarSign,
  TrendingUp,
  Sparkles,
  Zap,
  Tag
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import {
  mockMarketplaceProducts,
  equipmentCategories,
  MarketplaceProduct,
  EquipmentCategory
} from '@/lib/mockData';

type StockFilter = 'all' | 'inStock' | 'outOfStock';
type BadgeFilter = 'all' | 'featured' | 'bestSeller' | 'newArrival' | 'onSale';

const categoryEmojiMap: Record<EquipmentCategory, string> = {
  heating: '🔥',
  cleaning: '🤖',
  'chemical-systems': '⚗️',
  filtration: '🌊',
  covers: '🛡️',
  lighting: '💡',
  accessories: '🪜',
  safety: '⚠️',
};

export default function ProductsPage() {
  const t = useTranslations('products');
  const tCommon = useTranslations('common');

  const [products, setProducts] = useState<MarketplaceProduct[]>(mockMarketplaceProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<EquipmentCategory | 'all'>('all');
  const [stockFilter, setStockFilter] = useState<StockFilter>('all');
  const [badgeFilter, setBadgeFilter] = useState<BadgeFilter>('all');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;

      const matchesStock =
        stockFilter === 'all' ||
        (stockFilter === 'inStock' && product.inStock) ||
        (stockFilter === 'outOfStock' && !product.inStock);

      const matchesBadge =
        badgeFilter === 'all' ||
        (badgeFilter === 'featured' && product.isFeatured) ||
        (badgeFilter === 'bestSeller' && product.isBestSeller) ||
        (badgeFilter === 'newArrival' && product.isNewArrival) ||
        (badgeFilter === 'onSale' && product.isOnSale);

      return matchesSearch && matchesCategory && matchesStock && matchesBadge;
    });
  }, [products, searchQuery, categoryFilter, stockFilter, badgeFilter]);

  const stats = useMemo(() => ({
    total: products.length,
    inStock: products.filter(p => p.inStock).length,
    outOfStock: products.filter(p => !p.inStock).length,
    featured: products.filter(p => p.isFeatured).length,
    totalValue: products.reduce((sum, p) => sum + p.price * (p.stockQuantity || 0), 0),
  }), [products]);

  const toggleFeatured = (productId: string) => {
    setProducts(prev => prev.map(p =>
      p.id === productId ? { ...p, isFeatured: !p.isFeatured } : p
    ));
  };

  const toggleOnSale = (productId: string) => {
    setProducts(prev => prev.map(p =>
      p.id === productId ? { ...p, isOnSale: !p.isOnSale } : p
    ));
  };

  const statCards = [
    { label: t('stats.totalProducts'), value: stats.total, icon: Package, color: 'text-admin-primary', bg: 'bg-admin-primary/10' },
    { label: t('stats.inStock'), value: stats.inStock, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: t('stats.outOfStock'), value: stats.outOfStock, icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
    { label: t('stats.featured'), value: stats.featured, icon: Star, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: t('stats.totalValue'), value: `€${stats.totalValue.toLocaleString()}`, icon: DollarSign, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Package className="w-7 h-7 text-admin-primary" />
              {t('title')}
            </h1>
            <p className="text-gray-600 mt-1">{t('subtitle')}</p>
          </div>
          <Link
            href="/products/new"
            className="flex items-center gap-2 px-4 py-2.5 bg-admin-primary text-white rounded-lg hover:bg-admin-secondary transition-colors"
          >
            <Plus className="w-5 h-5" />
            {t('addProduct')}
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-200 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${stat.bg}`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-md">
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
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as EquipmentCategory | 'all')}
              className="appearance-none pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-admin-primary bg-white"
            >
              <option value="all">{t('allCategories')}</option>
              {equipmentCategories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Stock Filter */}
          <div className="relative">
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value as StockFilter)}
              className="appearance-none pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-admin-primary bg-white"
            >
              <option value="all">{t('allStock')}</option>
              <option value="inStock">{t('inStock')}</option>
              <option value="outOfStock">{t('outOfStock')}</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Badge Filter */}
          <div className="relative">
            <select
              value={badgeFilter}
              onChange={(e) => setBadgeFilter(e.target.value as BadgeFilter)}
              className="appearance-none pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-admin-primary bg-white"
            >
              <option value="all">{t('allBadges')}</option>
              <option value="featured">{t('featured')}</option>
              <option value="bestSeller">{t('bestSeller')}</option>
              <option value="newArrival">{t('newArrival')}</option>
              <option value="onSale">{t('onSale')}</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">{t('noProducts')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group"
              >
                {/* Product Image / Emoji Fallback */}
                <div className="relative h-40 bg-gray-50 flex items-center justify-center">
                  <span className="text-5xl">{categoryEmojiMap[product.category]}</span>

                  {/* Badges */}
                  <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                    {product.isFeatured && (
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        {t('featured')}
                      </span>
                    )}
                    {product.isBestSeller && (
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded-full flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {t('bestSeller')}
                      </span>
                    )}
                    {product.isNewArrival && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        {t('newArrival')}
                      </span>
                    )}
                    {product.isOnSale && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        {t('onSale')}
                      </span>
                    )}
                  </div>

                  {/* Stock status */}
                  <div className="absolute top-2 right-2">
                    {product.inStock ? (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        {t('inStock')} ({product.stockQuantity})
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                        {t('outOfStock')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2">
                      {product.name}
                    </h3>
                  </div>

                  <p className="text-xs text-gray-500 mb-2">{product.brand}</p>

                  <div className="flex items-center gap-1 mb-2">
                    <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {equipmentCategories.find(c => c.id === product.category)?.name}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-gray-900">
                      €{product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        €{product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-medium text-gray-900">{product.rating}</span>
                    <span className="text-xs text-gray-400">({product.reviewCount} {t('reviews')})</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => toggleFeatured(product.id)}
                      className={`flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        product.isFeatured
                          ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                      title={t('actions.toggleFeatured')}
                    >
                      <Star className="w-3.5 h-3.5" />
                      {t('featured')}
                    </button>
                    <button
                      onClick={() => toggleOnSale(product.id)}
                      className={`flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        product.isOnSale
                          ? 'bg-red-100 text-red-700 hover:bg-red-200'
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                      title={t('actions.toggleOnSale')}
                    >
                      <Zap className="w-3.5 h-3.5" />
                      {t('onSale')}
                    </button>
                    <Link
                      href={`/products/${product.id}/edit`}
                      className="p-1.5 bg-admin-primary/10 text-admin-primary rounded-lg hover:bg-admin-primary/20 transition-colors"
                      title={tCommon('edit')}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
