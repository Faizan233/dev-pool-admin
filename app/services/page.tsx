'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  Wrench,
  Search,
  ChevronDown,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  Layers,
  TrendingUp,
  Eye,
  Plus,
  ToggleLeft,
  ToggleRight,
  Download,
  ExternalLink
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockProviders } from '@/lib/mockData';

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
  active: boolean;
  bookingsCount: number;
}

const allServices: PlatformService[] = mockProviders.flatMap((provider) =>
  provider.services.map((service, idx) => ({
    id: `${provider.id}-${service.id}`,
    name: service.name,
    description: service.description,
    price: service.price,
    duration: service.duration,
    category: getCategoryFromService(service.name),
    providerId: provider.id,
    providerName: provider.name,
    providerRating: provider.rating,
    active: true,
    bookingsCount: Math.floor(Math.random() * 50) + 5 // mock count
  }))
);

function getCategoryFromService(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('clean') || lower.includes('maintenance') || lower.includes('balance') || lower.includes('filter') || lower.includes('testing') || lower.includes('service') || lower.includes('management') || lower.includes('prep')) return 'Maintenance';
  if (lower.includes('build') || lower.includes('construction') || lower.includes('design') || lower.includes('pool') && (lower.includes('combo') || lower.includes('deck') || lower.includes('ground') || lower.includes('fiberglass') || lower.includes('concrete') || lower.includes('renovation') || lower.includes('premium'))) return 'Construction';
  if (lower.includes('repair') || lower.includes('heater') || lower.includes('replacement') || lower.includes('conversion')) return 'Repair';
  if (lower.includes('treatment') || lower.includes('algae') || lower.includes('chemical') || lower.includes('shock')) return 'Chemical';
  return 'Other';
}

export default function ServicesPage() {
  const router = useRouter();
  const t = useTranslations('services');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [services, setServices] = useState<PlatformService[]>(allServices);

  const categories = useMemo(() => {
    const cats = new Set(allServices.map(s => s.category));
    return Array.from(cats).sort();
  }, []);

  const filteredServices = useMemo(() => {
    let result = [...services];

    if (categoryFilter !== 'all') {
      result = result.filter(s => s.category === categoryFilter);
    }

    if (statusFilter !== 'all') {
      result = result.filter(s => statusFilter === 'active' ? s.active : !s.active);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.providerName.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query)
      );
    }

    return result;
  }, [services, categoryFilter, statusFilter, searchQuery]);

  const stats = {
    total: services.length,
    active: services.filter(s => s.active).length,
    categories: categories.length,
    avgPrice: Math.round(services.reduce((sum, s) => sum + s.price, 0) / services.length)
  };

  const toggleServiceActive = (serviceId: string) => {
    setServices(prev => prev.map(s =>
      s.id === serviceId ? { ...s, active: !s.active } : s
    ));
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('title')}</h1>
            <p className="text-gray-600">{t('subtitle')}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              Export
            </button>
            <Link
              href="/services/new"
              className="flex items-center gap-2 px-4 py-2.5 bg-admin-primary text-white rounded-lg hover:bg-admin-secondary transition-colors"
            >
              <Plus className="w-5 h-5" />
              {t('addService')}
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: t('stats.totalServices'), value: stats.total, icon: Wrench, color: 'text-gray-900', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
            { label: t('stats.active'), value: stats.active, icon: CheckCircle, color: 'text-green-600', iconBg: 'bg-green-100', iconColor: 'text-green-600' },
            { label: t('stats.categories'), value: stats.categories, icon: Layers, color: 'text-purple-600', iconBg: 'bg-purple-100', iconColor: 'text-purple-600' },
            { label: t('stats.avgPrice'), value: `$${stats.avgPrice.toLocaleString()}`, icon: DollarSign, color: 'text-admin-primary', iconBg: 'bg-red-100', iconColor: 'text-admin-primary' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl border border-gray-200 p-4"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 ${stat.iconBg} rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
              </div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
            />
          </div>
          <div className="relative">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Services Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Service</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Provider</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Bookings</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredServices.map((service, index) => {
                  const categoryColors: Record<string, string> = {
                    Maintenance: 'bg-blue-100 text-blue-700',
                    Construction: 'bg-purple-100 text-purple-700',
                    Repair: 'bg-orange-100 text-orange-700',
                    Chemical: 'bg-green-100 text-green-700',
                    Other: 'bg-gray-100 text-gray-700'
                  };

                  return (
                    <motion.tr
                      key={service.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.03 }}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-6 py-4">
                        <div>
                          <Link
                            href={`/services/${service.id}`}
                            className="font-medium text-gray-900 hover:text-admin-primary transition-colors"
                          >
                            {service.name}
                          </Link>
                          <p className="text-sm text-gray-500 line-clamp-1">{service.description}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-gray-900">{service.providerName}</p>
                        <p className="text-sm text-gray-500">{service.providerRating} rating</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${categoryColors[service.category] || categoryColors.Other}`}>
                          {service.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">${service.price.toLocaleString()}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-gray-600">{service.duration}</p>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleServiceActive(service.id)}
                          className="flex items-center gap-1.5"
                        >
                          {service.active ? (
                            <>
                              <ToggleRight className="w-6 h-6 text-green-500" />
                              <span className="text-xs font-medium text-green-700">Active</span>
                            </>
                          ) : (
                            <>
                              <ToggleLeft className="w-6 h-6 text-gray-400" />
                              <span className="text-xs font-medium text-gray-500">Inactive</span>
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-gray-900 font-medium">{service.bookingsCount}</p>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => router.push(`/users/prov-${service.providerId}`)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-admin-primary hover:bg-admin-primary/10 rounded-lg transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View Provider
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-12">
              <Wrench className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No services found</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
