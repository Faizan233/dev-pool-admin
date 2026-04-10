'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import {
  Brain,
  ScanEye,
  Link2,
  Cog,
  ChevronRight,
  ToggleLeft,
  ToggleRight,
  Save,
  RefreshCw,
  AlertTriangle,
  Sparkles,
  ShoppingBag,
  Eye,
  BarChart3,
  Plus,
  X,
  Edit3,
  Check,
  Trash2,
  Image as ImageIcon,
  Target,
  Globe,
  DollarSign,
  Percent,
  Clock,
  Zap
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

type AIRulesTab = 'detection' | 'mapping' | 'configuration';

// ---------- Mock Data ----------

interface DetectionRule {
  id: string;
  issueName: string;
  confidenceThreshold: number;
  severity: 'Low' | 'Medium' | 'High';
  autoSuggestServices: boolean;
  autoSuggestProducts: boolean;
  enabled: boolean;
}

interface IssueTagMapping {
  id: string;
  issueName: string;
  tags: string[];
}

interface RegionalMultiplier {
  id: string;
  region: string;
  multiplier: number;
}

const initialDetectionRules: DetectionRule[] = [
  { id: 'dr-1', issueName: 'Algae', confidenceThreshold: 75, severity: 'Medium', autoSuggestServices: true, autoSuggestProducts: true, enabled: true },
  { id: 'dr-2', issueName: 'Cloudy Water', confidenceThreshold: 60, severity: 'Low', autoSuggestServices: true, autoSuggestProducts: true, enabled: true },
  { id: 'dr-3', issueName: 'pH Imbalance', confidenceThreshold: 80, severity: 'Medium', autoSuggestServices: true, autoSuggestProducts: false, enabled: true },
  { id: 'dr-4', issueName: 'Calcium Buildup', confidenceThreshold: 70, severity: 'Low', autoSuggestServices: false, autoSuggestProducts: true, enabled: true },
  { id: 'dr-5', issueName: 'Equipment Malfunction', confidenceThreshold: 85, severity: 'High', autoSuggestServices: true, autoSuggestProducts: true, enabled: true },
  { id: 'dr-6', issueName: 'Cracks/Leaks', confidenceThreshold: 90, severity: 'High', autoSuggestServices: true, autoSuggestProducts: false, enabled: false },
];

const initialIssueTagMappings: IssueTagMapping[] = [
  { id: 'itm-1', issueName: 'Algae buildup', tags: ['algae', 'cleaning', 'chemical'] },
  { id: 'itm-2', issueName: 'Cloudy water', tags: ['cloudy-water', 'filtration', 'chemical', 'cleaning'] },
  { id: 'itm-3', issueName: 'pH imbalance', tags: ['ph-balance', 'chemical'] },
  { id: 'itm-4', issueName: 'Calcium buildup', tags: ['calcium-buildup', 'chemical', 'cleaning'] },
  { id: 'itm-5', issueName: 'Equipment malfunction', tags: ['equipment-malfunction', 'equipment-repair', 'maintenance'] },
  { id: 'itm-6', issueName: 'Cracks or leaks', tags: ['cracks', 'leaks', 'repair'] },
];

const availableTagsList = [
  'algae', 'ph-balance', 'cloudy-water', 'cracks', 'leaks', 'heating',
  'filtration', 'chemical', 'equipment-repair', 'calcium-buildup',
  'equipment-malfunction', 'cleaning', 'maintenance', 'repair',
  'automation', 'energy-saving', 'eco-friendly', 'safety'
];

const initialRegionalMultipliers: RegionalMultiplier[] = [
  { id: 'rm-1', region: 'Ile-de-France', multiplier: 1.25 },
  { id: 'rm-2', region: 'Provence-Alpes-Cote d\'Azur', multiplier: 1.15 },
  { id: 'rm-3', region: 'Occitanie', multiplier: 1.0 },
  { id: 'rm-4', region: 'Nouvelle-Aquitaine', multiplier: 1.05 },
  { id: 'rm-5', region: 'Auvergne-Rhone-Alpes', multiplier: 1.10 },
  { id: 'rm-6', region: 'Bretagne', multiplier: 0.95 },
];

// ---------- Component ----------

export default function AIRulesPage() {
  const t = useTranslations('common');
  const [activeTab, setActiveTab] = useState<AIRulesTab>('detection');
  const [saved, setSaved] = useState(false);

  // Tab 1: Detection Rules state
  const [detectionRules, setDetectionRules] = useState<DetectionRule[]>(initialDetectionRules);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);

  // Tab 2: Issue-to-Tag Mapping state
  const [tagMappings, setTagMappings] = useState<IssueTagMapping[]>(initialIssueTagMappings);
  const [editingMappingId, setEditingMappingId] = useState<string | null>(null);
  const [showAddMapping, setShowAddMapping] = useState(false);
  const [newMappingName, setNewMappingName] = useState('');
  const [newMappingTags, setNewMappingTags] = useState<string[]>([]);

  // Tab 3: AI Configuration state
  const [modelVersion, setModelVersion] = useState('v2.1-stable');
  const [globalConfidence, setGlobalConfidence] = useState(70);
  const [maxDetections, setMaxDetections] = useState(5);
  const [regionalMultipliers, setRegionalMultipliers] = useState<RegionalMultiplier[]>(initialRegionalMultipliers);
  const [editingMultiplierId, setEditingMultiplierId] = useState<string | null>(null);
  const [baseLaborCost, setBaseLaborCost] = useState(45);
  const [materialsMarkup, setMaterialsMarkup] = useState(25);
  const [emergencySurcharge, setEmergencySurcharge] = useState(50);
  const [aiFeatures, setAiFeatures] = useState({
    autoDetect: true,
    autoSuggestServices: true,
    autoSuggestProducts: true,
    visualMarkers: true,
    confidenceScores: false,
  });

  const tabs = [
    { key: 'detection' as const, label: 'Detection Rules', icon: ScanEye, description: 'Confidence & severity per issue' },
    { key: 'mapping' as const, label: 'Issue-to-Tag Mapping', icon: Link2, description: 'Map issues to system tags' },
    { key: 'configuration' as const, label: 'AI Configuration', icon: Cog, description: 'Model, pricing & feature flags' },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  // ---------- Detection Rules Helpers ----------

  const updateRule = (id: string, updates: Partial<DetectionRule>) => {
    setDetectionRules(rules => rules.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const toggleRuleEnabled = (id: string) => {
    setDetectionRules(rules => rules.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  const severityColor = (s: string) => {
    if (s === 'High') return 'bg-red-100 text-red-700';
    if (s === 'Medium') return 'bg-amber-100 text-amber-700';
    return 'bg-green-100 text-green-700';
  };

  // ---------- Tag Mapping Helpers ----------

  const removeTagFromMapping = (mappingId: string, tag: string) => {
    setTagMappings(m => m.map(mapping =>
      mapping.id === mappingId
        ? { ...mapping, tags: mapping.tags.filter(t => t !== tag) }
        : mapping
    ));
  };

  const addTagToMapping = (mappingId: string, tag: string) => {
    setTagMappings(m => m.map(mapping =>
      mapping.id === mappingId && !mapping.tags.includes(tag)
        ? { ...mapping, tags: [...mapping.tags, tag] }
        : mapping
    ));
  };

  const addNewMapping = () => {
    if (!newMappingName.trim()) return;
    const newMapping: IssueTagMapping = {
      id: `itm-${Date.now()}`,
      issueName: newMappingName.trim(),
      tags: newMappingTags,
    };
    setTagMappings([...tagMappings, newMapping]);
    setNewMappingName('');
    setNewMappingTags([]);
    setShowAddMapping(false);
  };

  const deleteMapping = (id: string) => {
    setTagMappings(m => m.filter(mapping => mapping.id !== id));
  };

  // ---------- AI Configuration Helpers ----------

  const toggleAiFeature = (feature: keyof typeof aiFeatures) => {
    setAiFeatures({ ...aiFeatures, [feature]: !aiFeatures[feature] });
  };

  const updateMultiplier = (id: string, value: number) => {
    setRegionalMultipliers(m => m.map(rm => rm.id === id ? { ...rm, multiplier: value } : rm));
  };

  // ---------- Stats ----------

  const enabledRulesCount = detectionRules.filter(r => r.enabled).length;
  const avgConfidence = Math.round(detectionRules.reduce((sum, r) => sum + r.confidenceThreshold, 0) / detectionRules.length);
  const highSeverityCount = detectionRules.filter(r => r.severity === 'High').length;
  const totalMappedTags = tagMappings.reduce((sum, m) => sum + m.tags.length, 0);

  const summaryStats = [
    { label: 'Active Rules', value: `${enabledRulesCount}/${detectionRules.length}`, icon: ScanEye, color: 'bg-admin-primary' },
    { label: 'Avg. Confidence', value: `${avgConfidence}%`, icon: Target, color: 'bg-blue-500' },
    { label: 'High Severity', value: highSeverityCount.toString(), icon: AlertTriangle, color: 'bg-red-500' },
    { label: 'Mapped Tags', value: totalMappedTags.toString(), icon: Link2, color: 'bg-purple-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Brain className="w-7 h-7 text-admin-primary" />
            AI Rules Management
          </h1>
          <p className="text-gray-600 mt-1">Configure AI detection rules, issue-to-tag mappings, and model settings</p>
        </div>

        {/* Summary Stats */}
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

        {/* Tabs + Content */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Tabs */}
          <div className="lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`w-full flex items-center gap-3 px-4 py-4 text-left transition-colors ${
                      activeTab === tab.key
                        ? 'bg-admin-primary/10 text-admin-primary border-l-4 border-admin-primary'
                        : 'text-gray-600 hover:bg-gray-50 border-l-4 border-transparent'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <div>
                      <span className="font-medium block">{tab.label}</span>
                      <span className="text-xs text-gray-400">{tab.description}</span>
                    </div>
                    <ChevronRight className={`w-4 h-4 ml-auto flex-shrink-0 ${
                      activeTab === tab.key ? 'text-admin-primary' : 'text-gray-300'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >

              {/* ============================== */}
              {/* Tab 1: Detection Rules         */}
              {/* ============================== */}
              {activeTab === 'detection' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Detection Rules</h2>
                    <p className="text-sm text-gray-500 mt-1">Configure confidence thresholds, severity levels, and auto-suggest behavior per issue type</p>
                  </div>

                  <div className="space-y-3">
                    {detectionRules.map((rule, index) => {
                      const isEditing = editingRuleId === rule.id;
                      return (
                        <motion.div
                          key={rule.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={`p-4 rounded-xl border ${rule.enabled ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-100 opacity-60'}`}
                        >
                          {/* Rule Header */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <h3 className="font-semibold text-gray-900">{rule.issueName}</h3>
                              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${severityColor(rule.severity)}`}>
                                {rule.severity}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              {!isEditing && (
                                <button
                                  onClick={() => setEditingRuleId(rule.id)}
                                  className="p-1.5 text-gray-400 hover:text-admin-primary hover:bg-admin-primary/5 rounded-lg transition-colors"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                              )}
                              {isEditing && (
                                <button
                                  onClick={() => setEditingRuleId(null)}
                                  className="p-1.5 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                              )}
                              <button
                                onClick={() => toggleRuleEnabled(rule.id)}
                                className="p-1"
                              >
                                {rule.enabled ? (
                                  <ToggleRight className="w-9 h-9 text-green-500" />
                                ) : (
                                  <ToggleLeft className="w-9 h-9 text-gray-400" />
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Confidence Threshold Slider */}
                          <div className="mb-3">
                            <div className="flex items-center justify-between mb-1">
                              <label className="text-sm text-gray-600">Detection Confidence Threshold</label>
                              <span className="text-sm font-semibold text-admin-primary">{rule.confidenceThreshold}%</span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={rule.confidenceThreshold}
                              onChange={(e) => updateRule(rule.id, { confidenceThreshold: Number(e.target.value) })}
                              disabled={!isEditing}
                              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-admin-primary disabled:opacity-60 disabled:cursor-default"
                            />
                            <div className="flex justify-between text-xs text-gray-400 mt-0.5">
                              <span>0%</span>
                              <span>50%</span>
                              <span>100%</span>
                            </div>
                          </div>

                          {/* Severity + Auto-suggest (inline editing) */}
                          {isEditing && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3 pt-3 border-t border-gray-100">
                              <div>
                                <label className="block text-sm text-gray-600 mb-1">Severity Level</label>
                                <select
                                  value={rule.severity}
                                  onChange={(e) => updateRule(rule.id, { severity: e.target.value as DetectionRule['severity'] })}
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none bg-white text-sm"
                                >
                                  <option value="Low">Low</option>
                                  <option value="Medium">Medium</option>
                                  <option value="High">High</option>
                                </select>
                              </div>
                              <div className="flex items-center gap-3 pt-5">
                                <button onClick={() => updateRule(rule.id, { autoSuggestServices: !rule.autoSuggestServices })} className="p-0.5">
                                  {rule.autoSuggestServices ? <ToggleRight className="w-8 h-8 text-green-500" /> : <ToggleLeft className="w-8 h-8 text-gray-400" />}
                                </button>
                                <span className="text-sm text-gray-700">Auto-suggest services</span>
                              </div>
                              <div className="flex items-center gap-3 pt-5">
                                <button onClick={() => updateRule(rule.id, { autoSuggestProducts: !rule.autoSuggestProducts })} className="p-0.5">
                                  {rule.autoSuggestProducts ? <ToggleRight className="w-8 h-8 text-green-500" /> : <ToggleLeft className="w-8 h-8 text-gray-400" />}
                                </button>
                                <span className="text-sm text-gray-700">Auto-suggest products</span>
                              </div>
                            </div>
                          )}

                          {/* Read-only auto-suggest status row */}
                          {!isEditing && (
                            <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
                              <span className="flex items-center gap-1">
                                <Sparkles className={`w-3.5 h-3.5 ${rule.autoSuggestServices ? 'text-green-500' : 'text-gray-300'}`} />
                                Services {rule.autoSuggestServices ? 'ON' : 'OFF'}
                              </span>
                              <span className="flex items-center gap-1">
                                <ShoppingBag className={`w-3.5 h-3.5 ${rule.autoSuggestProducts ? 'text-green-500' : 'text-gray-300'}`} />
                                Products {rule.autoSuggestProducts ? 'ON' : 'OFF'}
                              </span>
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Save */}
                  <div className="pt-4 border-t border-gray-100">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-5 py-2.5 bg-admin-primary text-white font-semibold rounded-xl hover:bg-admin-secondary transition-colors"
                    >
                      {saved ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      {saved ? 'Saved!' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              )}

              {/* ============================== */}
              {/* Tab 2: Issue-to-Tag Mapping    */}
              {/* ============================== */}
              {activeTab === 'mapping' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">Issue-to-Tag Mapping</h2>
                      <p className="text-sm text-gray-500 mt-1">Map detected issues to system tags for automatic product and service recommendations</p>
                    </div>
                    <button
                      onClick={() => setShowAddMapping(!showAddMapping)}
                      className="flex items-center gap-2 px-4 py-2 bg-admin-primary text-white rounded-lg hover:bg-admin-primary/90 transition-colors text-sm"
                    >
                      <Plus className="w-4 h-4" />
                      Add Mapping
                    </button>
                  </div>

                  {/* Add Mapping Form */}
                  {showAddMapping && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-5 bg-gray-50 rounded-xl border border-gray-200"
                    >
                      <h3 className="text-sm font-semibold text-gray-700 mb-4">New Issue Mapping</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">Issue Name</label>
                          <input
                            type="text"
                            value={newMappingName}
                            onChange={(e) => setNewMappingName(e.target.value)}
                            placeholder="e.g., Stained surfaces"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-600 mb-2">Select Tags</label>
                          <div className="flex flex-wrap gap-2">
                            {availableTagsList.map(tag => (
                              <button
                                key={tag}
                                onClick={() => {
                                  setNewMappingTags(prev =>
                                    prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
                                  );
                                }}
                                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                                  newMappingTags.includes(tag)
                                    ? 'bg-admin-primary text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                              >
                                {tag}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => { setShowAddMapping(false); setNewMappingName(''); setNewMappingTags([]); }}
                            className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-sm"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={addNewMapping}
                            disabled={!newMappingName.trim() || newMappingTags.length === 0}
                            className="px-4 py-2 bg-admin-primary text-white rounded-lg hover:bg-admin-primary/90 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Add Mapping
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Mapping Table */}
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Issue Name</th>
                          <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Mapped Tags</th>
                          <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {tagMappings.map((mapping, index) => {
                          const isEditing = editingMappingId === mapping.id;
                          return (
                            <motion.tr
                              key={mapping.id}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: index * 0.03 }}
                              className="hover:bg-gray-50"
                            >
                              <td className="px-6 py-4">
                                <p className="font-medium text-gray-900">{mapping.issueName}</p>
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex flex-wrap gap-1.5">
                                  {mapping.tags.map(tag => (
                                    <span
                                      key={tag}
                                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                                        isEditing ? 'bg-admin-primary/10 text-admin-primary' : 'bg-gray-100 text-gray-700'
                                      }`}
                                    >
                                      {tag}
                                      {isEditing && (
                                        <button
                                          onClick={() => removeTagFromMapping(mapping.id, tag)}
                                          className="ml-0.5 hover:text-red-500"
                                        >
                                          <X className="w-3 h-3" />
                                        </button>
                                      )}
                                    </span>
                                  ))}
                                  {isEditing && (
                                    <div className="relative group">
                                      <button className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-400 border border-dashed border-gray-300 hover:border-admin-primary hover:text-admin-primary transition-colors">
                                        <Plus className="w-3 h-3 inline" /> add
                                      </button>
                                      <div className="absolute top-full left-0 mt-1 z-10 hidden group-hover:block bg-white border border-gray-200 rounded-lg shadow-lg p-2 w-56 max-h-48 overflow-y-auto">
                                        {availableTagsList.filter(t => !mapping.tags.includes(t)).map(tag => (
                                          <button
                                            key={tag}
                                            onClick={() => addTagToMapping(mapping.id, tag)}
                                            className="block w-full text-left px-3 py-1.5 text-xs text-gray-600 hover:bg-admin-primary/5 hover:text-admin-primary rounded transition-colors"
                                          >
                                            {tag}
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  {isEditing ? (
                                    <button
                                      onClick={() => setEditingMappingId(null)}
                                      className="p-1.5 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                                    >
                                      <Check className="w-4 h-4" />
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => setEditingMappingId(mapping.id)}
                                      className="p-1.5 text-gray-400 hover:text-admin-primary hover:bg-admin-primary/5 rounded-lg transition-colors"
                                    >
                                      <Edit3 className="w-4 h-4" />
                                    </button>
                                  )}
                                  <button
                                    onClick={() => deleteMapping(mapping.id)}
                                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </motion.tr>
                          );
                        })}
                      </tbody>
                    </table>

                    {tagMappings.length === 0 && (
                      <div className="text-center py-12">
                        <Link2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">No issue-to-tag mappings configured</p>
                      </div>
                    )}
                  </div>

                  {/* Save */}
                  <div className="pt-4 border-t border-gray-100">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-5 py-2.5 bg-admin-primary text-white font-semibold rounded-xl hover:bg-admin-secondary transition-colors"
                    >
                      {saved ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      {saved ? 'Saved!' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              )}

              {/* ============================== */}
              {/* Tab 3: AI Configuration        */}
              {/* ============================== */}
              {activeTab === 'configuration' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">AI Configuration</h2>
                    <p className="text-sm text-gray-500 mt-1">Model settings, regional pricing, cost rules, and feature flags</p>
                  </div>

                  {/* AI Model Settings */}
                  <div className="space-y-5">
                    <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Brain className="w-4 h-4 text-admin-primary" />
                      AI Model Settings
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Model Version</label>
                        <select
                          value={modelVersion}
                          onChange={(e) => setModelVersion(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none bg-white"
                        >
                          <option value="v2.1-stable">v2.1 Stable</option>
                          <option value="v2.2-beta">v2.2 Beta</option>
                          <option value="v3.0-preview">v3.0 Preview</option>
                          <option value="v1.9-legacy">v1.9 Legacy</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Global Confidence Threshold</label>
                        <div className="flex items-center gap-3">
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={globalConfidence}
                            onChange={(e) => setGlobalConfidence(Number(e.target.value))}
                            className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-admin-primary"
                          />
                          <span className="text-sm font-semibold text-admin-primary w-12 text-right">{globalConfidence}%</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Max Detections Per Image</label>
                        <input
                          type="number"
                          min="1"
                          max="20"
                          value={maxDetections}
                          onChange={(e) => setMaxDetections(Math.min(20, Math.max(1, Number(e.target.value))))}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Regional Pricing Multipliers */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-admin-primary" />
                      Regional Pricing Multipliers
                    </h3>

                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Region</th>
                            <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Multiplier</th>
                            <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {regionalMultipliers.map((rm, index) => {
                            const isEditing = editingMultiplierId === rm.id;
                            return (
                              <motion.tr
                                key={rm.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: index * 0.03 }}
                                className="hover:bg-gray-50"
                              >
                                <td className="px-6 py-3">
                                  <p className="font-medium text-gray-900">{rm.region}</p>
                                </td>
                                <td className="px-6 py-3 text-right">
                                  {isEditing ? (
                                    <input
                                      type="number"
                                      step="0.05"
                                      min="0.5"
                                      max="3.0"
                                      value={rm.multiplier}
                                      onChange={(e) => updateMultiplier(rm.id, parseFloat(e.target.value) || 1)}
                                      className="w-24 px-2 py-1 border border-gray-300 rounded-lg focus:ring-1 focus:ring-admin-primary outline-none text-sm text-right"
                                    />
                                  ) : (
                                    <span className={`font-semibold ${rm.multiplier > 1 ? 'text-amber-600' : rm.multiplier < 1 ? 'text-green-600' : 'text-gray-600'}`}>
                                      {rm.multiplier.toFixed(2)}x
                                    </span>
                                  )}
                                </td>
                                <td className="px-6 py-3 text-right">
                                  {isEditing ? (
                                    <button
                                      onClick={() => setEditingMultiplierId(null)}
                                      className="p-1.5 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                                    >
                                      <Check className="w-4 h-4" />
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => setEditingMultiplierId(rm.id)}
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
                    </div>
                  </div>

                  {/* Cost Estimation Rules */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-admin-primary" />
                      Cost Estimation Rules
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Base Labor Cost */}
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          <Clock className="w-4 h-4 inline mr-1" />
                          Base Labor Cost / Hour
                        </label>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input
                            type="number"
                            min="0"
                            value={baseLaborCost}
                            onChange={(e) => setBaseLaborCost(Math.max(0, Number(e.target.value)))}
                            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                          />
                        </div>
                      </div>

                      {/* Materials Markup */}
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          <Percent className="w-4 h-4 inline mr-1" />
                          Materials Markup
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={materialsMarkup}
                            onChange={(e) => setMaterialsMarkup(Math.min(100, Math.max(0, Number(e.target.value))))}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                          />
                          <span className="text-gray-500 font-medium">%</span>
                        </div>
                      </div>

                      {/* Emergency Surcharge */}
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          <Zap className="w-4 h-4 inline mr-1" />
                          Emergency Surcharge
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0"
                            max="200"
                            value={emergencySurcharge}
                            onChange={(e) => setEmergencySurcharge(Math.min(200, Math.max(0, Number(e.target.value))))}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                          />
                          <span className="text-gray-500 font-medium">%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Features */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-admin-primary" />
                      AI Features
                    </h3>

                    <div className="space-y-3">
                      {[
                        { key: 'autoDetect' as const, label: 'Auto-detect Issues', description: 'Automatically detect pool issues from uploaded photos', icon: ScanEye },
                        { key: 'autoSuggestServices' as const, label: 'Auto-suggest Services', description: 'Recommend matching services based on detected issues', icon: Sparkles },
                        { key: 'autoSuggestProducts' as const, label: 'Auto-suggest Products', description: 'Recommend matching products based on detected issues', icon: ShoppingBag },
                        { key: 'visualMarkers' as const, label: 'Visual Markers on Images', description: 'Show bounding boxes and annotations on analyzed images', icon: ImageIcon },
                        { key: 'confidenceScores' as const, label: 'Confidence Scores Display', description: 'Show detection confidence percentages to end users', icon: BarChart3 },
                      ].map((feature, index) => {
                        const FeatureIcon = feature.icon;
                        const isEnabled = aiFeatures[feature.key];
                        return (
                          <motion.div
                            key={feature.key}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                isEnabled ? 'bg-admin-primary/10' : 'bg-gray-100'
                              }`}>
                                <FeatureIcon className={`w-5 h-5 ${
                                  isEnabled ? 'text-admin-primary' : 'text-gray-400'
                                }`} />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{feature.label}</p>
                                <p className="text-sm text-gray-500">{feature.description}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => toggleAiFeature(feature.key)}
                              className="p-1 flex-shrink-0"
                            >
                              {isEnabled ? (
                                <ToggleRight className="w-10 h-10 text-green-500" />
                              ) : (
                                <ToggleLeft className="w-10 h-10 text-gray-400" />
                              )}
                            </button>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Active Features Summary */}
                    <div className="p-4 bg-admin-primary/5 border border-admin-primary/20 rounded-xl">
                      <p className="text-sm text-admin-primary font-medium">
                        {Object.values(aiFeatures).filter(Boolean).length} of {Object.keys(aiFeatures).length} AI features enabled
                      </p>
                    </div>
                  </div>

                  {/* Save */}
                  <div className="pt-4 border-t border-gray-100">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-5 py-2.5 bg-admin-primary text-white font-semibold rounded-xl hover:bg-admin-secondary transition-colors"
                    >
                      {saved ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      {saved ? 'Saved!' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
