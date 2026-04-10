'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import {
  Settings,
  Globe,
  Mail,
  Phone,
  DollarSign,
  Percent,
  CreditCard,
  Building2,
  Wallet,
  Calculator,
  ToggleLeft,
  ToggleRight,
  Save,
  AlertTriangle,
  Sparkles,
  ShoppingBag,
  SlidersHorizontal,
  Languages,
  Moon,
  MessageSquare,
  Star,
  Bell,
  RefreshCw,
  Shield,
  ChevronRight
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

type PlatformTab = 'general' | 'commission' | 'payments' | 'features';

export default function PlatformSettingsPage() {
  const t = useTranslations('common');
  const [activeTab, setActiveTab] = useState<PlatformTab>('general');
  const [saved, setSaved] = useState(false);

  // General Settings State
  const [platformName, setPlatformName] = useState('PoolMatch');
  const [supportEmail, setSupportEmail] = useState('support@poolmatch.com');
  const [supportPhone, setSupportPhone] = useState('+1 (800) 555-POOL');
  const [defaultCurrency, setDefaultCurrency] = useState('EUR');
  const [defaultLanguage, setDefaultLanguage] = useState('en');
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  // Commission Settings State
  const [platformCommission, setPlatformCommission] = useState(5);
  const [partnerCommission, setPartnerCommission] = useState(10);
  const [minimumPayout, setMinimumPayout] = useState(50);
  const [calcAmount, setCalcAmount] = useState(1000);

  // Payments Settings State
  const [paymentMethods, setPaymentMethods] = useState({
    creditCard: true,
    bankTransfer: true,
    paypal: false
  });
  const [taxRate, setTaxRate] = useState(20);
  const [autoPayout, setAutoPayout] = useState(true);
  const [payoutFrequency, setPayoutFrequency] = useState('biweekly');
  const [refundPolicy, setRefundPolicy] = useState('14');

  // Features State
  const [features, setFeatures] = useState({
    aiEstimation: true,
    marketplace: true,
    configurator: true,
    multiLanguage: true,
    darkMode: false,
    customerReviews: true,
    providerRatings: true,
    pushNotifications: false
  });

  const providerShare = 100 - platformCommission - partnerCommission;

  const tabs = [
    { key: 'general' as const, label: 'General', icon: Globe, description: 'Basic platform configuration' },
    { key: 'commission' as const, label: 'Commission', icon: Percent, description: 'Revenue sharing settings' },
    { key: 'payments' as const, label: 'Payments', icon: CreditCard, description: 'Payment methods & policies' },
    { key: 'features' as const, label: 'Features', icon: Sparkles, description: 'Toggle platform features' }
  ];

  const featuresList = [
    { key: 'aiEstimation', label: 'AI Estimation', description: 'Enable AI-powered pool cost estimation using photo analysis', icon: Sparkles },
    { key: 'marketplace', label: 'Marketplace', description: 'Allow customers to browse and purchase pool products', icon: ShoppingBag },
    { key: 'configurator', label: 'Pool Configurator', description: 'Interactive 3D pool builder for customer quotes', icon: SlidersHorizontal },
    { key: 'multiLanguage', label: 'Multi-Language Support', description: 'Allow users to switch between available languages', icon: Languages },
    { key: 'darkMode', label: 'Dark Mode', description: 'Enable dark theme option across all customer-facing apps', icon: Moon },
    { key: 'customerReviews', label: 'Customer Reviews', description: 'Allow customers to leave reviews on completed jobs', icon: MessageSquare },
    { key: 'providerRatings', label: 'Provider Ratings', description: 'Display star ratings on provider profiles', icon: Star },
    { key: 'pushNotifications', label: 'Push Notifications', description: 'Send browser and mobile push notifications to users', icon: Bell }
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const togglePaymentMethod = (method: keyof typeof paymentMethods) => {
    setPaymentMethods({ ...paymentMethods, [method]: !paymentMethods[method] });
  };

  const toggleFeature = (feature: keyof typeof features) => {
    setFeatures({ ...features, [feature]: !features[feature] });
  };

  // Commission calculator
  const platformAmount = (calcAmount * platformCommission) / 100;
  const partnerAmount = (calcAmount * partnerCommission) / 100;
  const providerAmount = calcAmount - platformAmount - partnerAmount;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Settings className="w-7 h-7 text-admin-primary" />
            Platform Settings
          </h1>
          <p className="text-gray-600 mt-1">Configure platform-wide settings and preferences</p>
        </div>

        {/* Maintenance Mode Warning */}
        {maintenanceMode && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3"
          >
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <div>
              <p className="font-medium text-amber-800">Maintenance Mode is Active</p>
              <p className="text-sm text-amber-600">The platform is currently unavailable to customers and providers. Only administrators can access the system.</p>
            </div>
          </motion.div>
        )}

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

          {/* Content */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              {/* General Tab */}
              {activeTab === 'general' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">General Settings</h2>
                    <p className="text-sm text-gray-500 mt-1">Configure basic platform information and defaults</p>
                  </div>

                  <div className="space-y-4">
                    {/* Platform Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        <Globe className="w-4 h-4 inline mr-1" />
                        Platform Name
                      </label>
                      <input
                        type="text"
                        value={platformName}
                        onChange={(e) => setPlatformName(e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                      />
                    </div>

                    {/* Support Email & Phone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          <Mail className="w-4 h-4 inline mr-1" />
                          Support Email
                        </label>
                        <input
                          type="email"
                          value={supportEmail}
                          onChange={(e) => setSupportEmail(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          <Phone className="w-4 h-4 inline mr-1" />
                          Support Phone
                        </label>
                        <input
                          type="tel"
                          value={supportPhone}
                          onChange={(e) => setSupportPhone(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                        />
                      </div>
                    </div>

                    {/* Currency & Language */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          <DollarSign className="w-4 h-4 inline mr-1" />
                          Default Currency
                        </label>
                        <select
                          value={defaultCurrency}
                          onChange={(e) => setDefaultCurrency(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none bg-white"
                        >
                          <option value="EUR">EUR - Euro</option>
                          <option value="USD">USD - US Dollar</option>
                          <option value="GBP">GBP - British Pound</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          <Languages className="w-4 h-4 inline mr-1" />
                          Default Language
                        </label>
                        <select
                          value={defaultLanguage}
                          onChange={(e) => setDefaultLanguage(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none bg-white"
                        >
                          <option value="en">English</option>
                          <option value="fr">French</option>
                          <option value="de">German</option>
                          <option value="es">Spanish</option>
                          <option value="nl">Dutch</option>
                        </select>
                      </div>
                    </div>

                    {/* Maintenance Mode */}
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <AlertTriangle className="w-5 h-5 text-gray-700" />
                            <h3 className="font-semibold text-gray-900">Maintenance Mode</h3>
                          </div>
                          <p className="text-sm text-gray-500">When enabled, only admins can access the platform. All customer and provider apps will show a maintenance page.</p>
                        </div>
                        <button
                          onClick={() => setMaintenanceMode(!maintenanceMode)}
                          className="p-1 flex-shrink-0"
                        >
                          {maintenanceMode ? (
                            <ToggleRight className="w-10 h-10 text-amber-500" />
                          ) : (
                            <ToggleLeft className="w-10 h-10 text-gray-400" />
                          )}
                        </button>
                      </div>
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

              {/* Commission Tab */}
              {activeTab === 'commission' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Commission Settings</h2>
                    <p className="text-sm text-gray-500 mt-1">Configure how revenue is split between the platform, partners, and providers</p>
                  </div>

                  {/* Commission Rates */}
                  <div className="space-y-5">
                    {/* Platform Commission */}
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        <Shield className="w-4 h-4 inline mr-1" />
                        Platform Commission Rate
                      </label>
                      <div className="flex items-center gap-4">
                        <input
                          type="range"
                          min="1"
                          max="30"
                          value={platformCommission}
                          onChange={(e) => setPlatformCommission(Number(e.target.value))}
                          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-admin-primary"
                        />
                        <div className="flex items-center gap-1 min-w-[80px]">
                          <input
                            type="number"
                            min="1"
                            max="30"
                            value={platformCommission}
                            onChange={(e) => setPlatformCommission(Math.min(30, Math.max(1, Number(e.target.value))))}
                            className="w-16 px-2 py-1.5 border border-gray-200 rounded-lg text-center font-medium focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                          />
                          <span className="text-gray-500 font-medium">%</span>
                        </div>
                      </div>
                    </div>

                    {/* Partner Commission */}
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        <Building2 className="w-4 h-4 inline mr-1" />
                        Default Partner Commission Rate
                      </label>
                      <div className="flex items-center gap-4">
                        <input
                          type="range"
                          min="1"
                          max="30"
                          value={partnerCommission}
                          onChange={(e) => setPartnerCommission(Number(e.target.value))}
                          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
                        />
                        <div className="flex items-center gap-1 min-w-[80px]">
                          <input
                            type="number"
                            min="1"
                            max="30"
                            value={partnerCommission}
                            onChange={(e) => setPartnerCommission(Math.min(30, Math.max(1, Number(e.target.value))))}
                            className="w-16 px-2 py-1.5 border border-gray-200 rounded-lg text-center font-medium focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                          />
                          <span className="text-gray-500 font-medium">%</span>
                        </div>
                      </div>
                    </div>

                    {/* Provider Share (calculated) */}
                    <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-green-800">Provider Gets Remainder</p>
                          <p className="text-xs text-green-600 mt-0.5">Automatically calculated from the remaining percentage</p>
                        </div>
                        <span className="text-2xl font-bold text-green-700">{providerShare}%</span>
                      </div>
                    </div>

                    {/* Visual Split */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Revenue Split Visualization</p>
                      <div className="h-8 flex rounded-xl overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${platformCommission}%` }}
                          className="bg-admin-primary flex items-center justify-center"
                        >
                          <span className="text-xs text-white font-medium">{platformCommission}%</span>
                        </motion.div>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${partnerCommission}%` }}
                          className="bg-purple-500 flex items-center justify-center"
                        >
                          <span className="text-xs text-white font-medium">{partnerCommission}%</span>
                        </motion.div>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${providerShare}%` }}
                          className="bg-green-500 flex items-center justify-center"
                        >
                          <span className="text-xs text-white font-medium">{providerShare}%</span>
                        </motion.div>
                      </div>
                      <div className="flex items-center justify-center gap-6 mt-3">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded bg-admin-primary" />
                          <span className="text-xs text-gray-600">Platform</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded bg-purple-500" />
                          <span className="text-xs text-gray-600">Partner</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded bg-green-500" />
                          <span className="text-xs text-gray-600">Provider</span>
                        </div>
                      </div>
                    </div>

                    {/* Commission Calculator */}
                    <div className="p-5 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2 mb-4">
                        <Calculator className="w-5 h-5 text-gray-700" />
                        <h3 className="font-semibold text-gray-900">Commission Calculator</h3>
                      </div>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Order Amount</label>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input
                            type="number"
                            value={calcAmount}
                            onChange={(e) => setCalcAmount(Math.max(0, Number(e.target.value)))}
                            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 bg-white rounded-lg border border-gray-200 text-center">
                          <p className="text-xs text-gray-500 mb-1">Platform</p>
                          <p className="text-lg font-bold text-admin-primary">${platformAmount.toFixed(2)}</p>
                          <p className="text-xs text-gray-400">{platformCommission}%</p>
                        </div>
                        <div className="p-3 bg-white rounded-lg border border-gray-200 text-center">
                          <p className="text-xs text-gray-500 mb-1">Partner</p>
                          <p className="text-lg font-bold text-purple-600">${partnerAmount.toFixed(2)}</p>
                          <p className="text-xs text-gray-400">{partnerCommission}%</p>
                        </div>
                        <div className="p-3 bg-white rounded-lg border border-gray-200 text-center">
                          <p className="text-xs text-gray-500 mb-1">Provider</p>
                          <p className="text-lg font-bold text-green-600">${providerAmount.toFixed(2)}</p>
                          <p className="text-xs text-gray-400">{providerShare}%</p>
                        </div>
                      </div>
                    </div>

                    {/* Minimum Payout */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        <Wallet className="w-4 h-4 inline mr-1" />
                        Minimum Payout Amount
                      </label>
                      <div className="relative w-48">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="number"
                          value={minimumPayout}
                          onChange={(e) => setMinimumPayout(Math.max(0, Number(e.target.value)))}
                          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                        />
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Providers must accumulate at least this amount before a payout is triggered</p>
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

              {/* Payments Tab */}
              {activeTab === 'payments' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Payment Settings</h2>
                    <p className="text-sm text-gray-500 mt-1">Configure payment methods, tax rates, and refund policies</p>
                  </div>

                  {/* Payment Methods */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Payment Methods Enabled</h3>
                    <div className="space-y-3">
                      {[
                        { key: 'creditCard' as const, label: 'Credit Card', description: 'Accept Visa, Mastercard, and American Express', icon: CreditCard },
                        { key: 'bankTransfer' as const, label: 'Bank Transfer', description: 'Direct SEPA and wire transfers', icon: Building2 },
                        { key: 'paypal' as const, label: 'PayPal', description: 'Accept PayPal payments and PayPal Credit', icon: Wallet }
                      ].map((method, index) => {
                        const MethodIcon = method.icon;
                        return (
                          <motion.div
                            key={method.key}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                paymentMethods[method.key] ? 'bg-admin-primary/10' : 'bg-gray-100'
                              }`}>
                                <MethodIcon className={`w-5 h-5 ${
                                  paymentMethods[method.key] ? 'text-admin-primary' : 'text-gray-400'
                                }`} />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{method.label}</p>
                                <p className="text-sm text-gray-500">{method.description}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => togglePaymentMethod(method.key)}
                              className="p-1"
                            >
                              {paymentMethods[method.key] ? (
                                <ToggleRight className="w-10 h-10 text-green-500" />
                              ) : (
                                <ToggleLeft className="w-10 h-10 text-gray-400" />
                              )}
                            </button>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tax Rate */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      <Percent className="w-4 h-4 inline mr-1" />
                      Tax Rate (VAT)
                    </label>
                    <div className="flex items-center gap-2 w-48">
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={taxRate}
                        onChange={(e) => setTaxRate(Math.min(50, Math.max(0, Number(e.target.value))))}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                      />
                      <span className="text-gray-500 font-medium">%</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Applied to all orders unless zone-specific tax rules override</p>
                  </div>

                  {/* Auto-Payout */}
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <RefreshCw className="w-5 h-5 text-gray-700" />
                          <h3 className="font-semibold text-gray-900">Automatic Payouts</h3>
                        </div>
                        <p className="text-sm text-gray-500">Automatically process provider and partner payouts on a schedule</p>
                      </div>
                      <button
                        onClick={() => setAutoPayout(!autoPayout)}
                        className="p-1 flex-shrink-0"
                      >
                        {autoPayout ? (
                          <ToggleRight className="w-10 h-10 text-green-500" />
                        ) : (
                          <ToggleLeft className="w-10 h-10 text-gray-400" />
                        )}
                      </button>
                    </div>
                    {autoPayout && (
                      <div className="mt-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Payout Frequency</label>
                        <select
                          value={payoutFrequency}
                          onChange={(e) => setPayoutFrequency(e.target.value)}
                          className="w-full max-w-xs px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none bg-white"
                        >
                          <option value="weekly">Weekly (every Monday)</option>
                          <option value="biweekly">Bi-weekly (1st & 15th)</option>
                          <option value="monthly">Monthly (1st of month)</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Refund Policy */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      <Shield className="w-4 h-4 inline mr-1" />
                      Refund Policy
                    </label>
                    <select
                      value={refundPolicy}
                      onChange={(e) => setRefundPolicy(e.target.value)}
                      className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none bg-white"
                    >
                      <option value="7">Full refund within 7 days of purchase</option>
                      <option value="14">Full refund within 14 days of purchase</option>
                      <option value="30">Full refund within 30 days of purchase</option>
                      <option value="0">No refunds (services only)</option>
                    </select>
                    <p className="text-xs text-gray-400 mt-1">This applies to all standard orders. Custom/completed work may have different terms.</p>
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

              {/* Features Tab */}
              {activeTab === 'features' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Feature Toggles</h2>
                    <p className="text-sm text-gray-500 mt-1">Enable or disable platform features across all apps</p>
                  </div>

                  <div className="space-y-3">
                    {featuresList.map((feature, index) => {
                      const FeatureIcon = feature.icon;
                      const isEnabled = features[feature.key as keyof typeof features];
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
                            onClick={() => toggleFeature(feature.key as keyof typeof features)}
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
                      {Object.values(features).filter(Boolean).length} of {Object.keys(features).length} features enabled
                    </p>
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
