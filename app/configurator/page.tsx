'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Sliders,
  DollarSign,
  Layers,
  Palette,
  Lightbulb,
  Settings,
  Edit3,
  Check,
  X,
  Plus,
  ToggleLeft,
  ToggleRight,
  Box,
  Grip,
  Droplets
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import {
  poolModels,
  floorTypes,
  linerColors,
  borderTypes,
  pavingTypes,
  lightingOptions,
  equipmentOptions
} from '@/lib/mockData';
import { ConfigOption } from '@shared/types';

type CategoryId = 'poolModels' | 'floorTypes' | 'linerColors' | 'borderTypes' | 'pavingTypes' | 'lightingOptions' | 'equipmentOptions';

interface CategoryConfig {
  id: CategoryId;
  label: string;
  icon: React.ReactNode;
  data: ConfigOption[];
  showColor?: boolean;
  showToggle?: boolean;
}

const categories: CategoryConfig[] = [
  { id: 'poolModels', label: 'Pool Models', icon: <Box className="w-4 h-4" />, data: poolModels, showToggle: true },
  { id: 'floorTypes', label: 'Floor Types', icon: <Layers className="w-4 h-4" />, data: floorTypes, showToggle: true },
  { id: 'linerColors', label: 'Liner Colors', icon: <Palette className="w-4 h-4" />, data: linerColors, showColor: true },
  { id: 'borderTypes', label: 'Border Types', icon: <Grip className="w-4 h-4" />, data: borderTypes },
  { id: 'pavingTypes', label: 'Paving Types', icon: <Droplets className="w-4 h-4" />, data: pavingTypes },
  { id: 'lightingOptions', label: 'Lighting', icon: <Lightbulb className="w-4 h-4" />, data: lightingOptions },
  { id: 'equipmentOptions', label: 'Equipment', icon: <Settings className="w-4 h-4" />, data: equipmentOptions, showToggle: true },
];

export default function ConfiguratorPage() {
  const [activeTab, setActiveTab] = useState<CategoryId>('poolModels');
  const [editingOption, setEditingOption] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Record<string, { name: string; price: number }>>({});
  const [disabledOptions, setDisabledOptions] = useState<Set<string>>(new Set());
  const [showAddForm, setShowAddForm] = useState(false);
  const [newOption, setNewOption] = useState({ name: '', description: '', priceModifier: 0 });

  const activeCategory = categories.find(c => c.id === activeTab)!;

  // Calculate pricing summary across all categories
  const pricingSummary = useMemo(() => {
    let totalOptions = 0;
    let avgModifier = 0;
    let maxModifier = 0;
    let minModifier = Infinity;
    let count = 0;

    categories.forEach(cat => {
      totalOptions += cat.data.length;
      cat.data.forEach(opt => {
        const mod = opt.priceModifier || 0;
        if (mod > 0) {
          avgModifier += mod;
          count++;
          if (mod > maxModifier) maxModifier = mod;
          if (mod < minModifier) minModifier = mod;
        }
      });
    });

    return {
      totalOptions,
      totalCategories: categories.length,
      avgModifier: count > 0 ? Math.round(avgModifier / count) : 0,
      maxModifier,
      minModifier: minModifier === Infinity ? 0 : minModifier,
    };
  }, []);

  const handleEdit = (optId: string, name: string, price: number) => {
    setEditingOption(optId);
    setEditValues({ ...editValues, [optId]: { name, price } });
  };

  const handleSave = (optId: string) => {
    // In a real app, API call here
    setEditingOption(null);
  };

  const toggleOption = (optId: string) => {
    const next = new Set(disabledOptions);
    if (next.has(optId)) {
      next.delete(optId);
    } else {
      next.add(optId);
    }
    setDisabledOptions(next);
  };

  const handleAddOption = () => {
    // In a real app, API call here
    setShowAddForm(false);
    setNewOption({ name: '', description: '', priceModifier: 0 });
  };

  const summaryStats = [
    {
      label: 'Total Options',
      value: pricingSummary.totalOptions.toString(),
      icon: Sliders,
      color: 'bg-blue-500',
    },
    {
      label: 'Categories',
      value: pricingSummary.totalCategories.toString(),
      icon: Layers,
      color: 'bg-purple-500',
    },
    {
      label: 'Avg. Price Modifier',
      value: `$${pricingSummary.avgModifier.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      label: 'Max Modifier',
      value: `$${pricingSummary.maxModifier.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-amber-500',
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Configurator Management</h1>
          <p className="text-gray-600 mt-1">Manage pool construction wizard options and pricing</p>
        </div>

        {/* Pricing Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-5 border border-gray-200"
              >
                <div className="flex items-start justify-between">
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex gap-1 bg-gray-100 p-1 rounded-lg overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setActiveTab(cat.id); setShowAddForm(false); setEditingOption(null); }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === cat.id
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {cat.icon}
                {cat.label}
                <span className="ml-1 text-xs text-gray-400">({cat.data.length})</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Category Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="space-y-4"
        >
          {/* Add button */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center gap-2 px-4 py-2 bg-admin-primary text-white rounded-lg hover:bg-admin-primary/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add {activeCategory.label.replace(/s$/, '')}
            </button>
          </div>

          {/* Add Form */}
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl border border-gray-200 p-5"
            >
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Add New Option</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Name</label>
                  <input
                    type="text"
                    value={newOption.name}
                    onChange={(e) => setNewOption({ ...newOption, name: e.target.value })}
                    placeholder="Option name"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Description</label>
                  <input
                    type="text"
                    value={newOption.description}
                    onChange={(e) => setNewOption({ ...newOption, description: e.target.value })}
                    placeholder="Short description"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Price Modifier ($)</label>
                  <input
                    type="number"
                    value={newOption.priceModifier}
                    onChange={(e) => setNewOption({ ...newOption, priceModifier: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddOption}
                  className="px-4 py-2 bg-admin-primary text-white rounded-lg hover:bg-admin-primary/90 transition-colors"
                >
                  Add Option
                </button>
              </div>
            </motion.div>
          )}

          {/* Options Grid/Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {activeCategory.showColor && (
                    <th className="w-12 px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Color</th>
                  )}
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price Modifier</th>
                  {activeCategory.showToggle && (
                    <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Enabled</th>
                  )}
                  <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {activeCategory.data.map((option, index) => {
                  const isEditing = editingOption === option.id;
                  const isDisabled = disabledOptions.has(option.id);

                  return (
                    <motion.tr
                      key={option.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.02 }}
                      className={`hover:bg-gray-50 ${isDisabled ? 'opacity-50' : ''}`}
                    >
                      {activeCategory.showColor && (
                        <td className="px-4 py-4">
                          <div
                            className="w-8 h-8 rounded-lg border border-gray-300 shadow-inner"
                            style={{ backgroundColor: option.color || '#ccc' }}
                            title={option.color || ''}
                          />
                        </td>
                      )}
                      <td className="px-6 py-4">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editValues[option.id]?.name ?? option.name}
                            onChange={(e) => setEditValues({
                              ...editValues,
                              [option.id]: { ...editValues[option.id], name: e.target.value }
                            })}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-admin-primary outline-none text-sm"
                          />
                        ) : (
                          <p className="font-medium text-gray-900">{option.name}</p>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-500">{option.description || '-'}</p>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-1">
                            <span className="text-sm text-gray-400">$</span>
                            <input
                              type="number"
                              value={editValues[option.id]?.price ?? (option.priceModifier || 0)}
                              onChange={(e) => setEditValues({
                                ...editValues,
                                [option.id]: { ...editValues[option.id], price: parseFloat(e.target.value) || 0 }
                              })}
                              className="w-24 px-2 py-1 border border-gray-300 rounded focus:ring-1 focus:ring-admin-primary outline-none text-sm text-right"
                            />
                          </div>
                        ) : (
                          <span className={`font-medium ${(option.priceModifier || 0) > 0 ? 'text-gray-900' : 'text-gray-400'}`}>
                            {(option.priceModifier || 0) > 0
                              ? `+$${(option.priceModifier || 0).toLocaleString()}`
                              : 'Base'}
                          </span>
                        )}
                      </td>
                      {activeCategory.showToggle && (
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => toggleOption(option.id)}
                            className="inline-flex items-center"
                          >
                            {isDisabled ? (
                              <ToggleLeft className="w-8 h-8 text-gray-300" />
                            ) : (
                              <ToggleRight className="w-8 h-8 text-green-500" />
                            )}
                          </button>
                        </td>
                      )}
                      <td className="px-6 py-4 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleSave(option.id)}
                              className="p-1.5 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setEditingOption(null)}
                              className="p-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleEdit(option.id, option.name, option.priceModifier || 0)}
                            className="p-1.5 text-gray-400 hover:text-admin-primary hover:bg-admin-primary/5 rounded-lg transition-colors"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>

            {activeCategory.data.length === 0 && (
              <div className="text-center py-12">
                <Sliders className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No options in this category</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
