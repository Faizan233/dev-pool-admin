'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  UserPlus,
  User,
  Mail,
  Phone,
  MapPin,
  Percent,
  Check,
  Info
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockZones, getAvailableZones } from '@/lib/zonePartnerData';

export default function AssignPartnerPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    zoneId: '',
    commissionRate: 10
  });

  const availableZones = getAvailableZones();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, send to API
    console.log('Assigning partner:', formData);
    router.push('/partners');
  };

  const selectedZone = mockZones.find(z => z.id === formData.zoneId);

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Partners
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Assign Partner to Zone</h1>
              <p className="text-gray-600">Create and assign a new zone partner</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-900 mb-1">Partner Responsibilities</p>
              <p className="text-sm text-blue-700">
                Partners manage providers in their zone, onboard new providers, distribute leads, and earn commission on all transactions.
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
          {/* Partner Information */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-purple-600" />
              Partner Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none"
                  placeholder="e.g., Sarah Mitchell"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none"
                    placeholder="sarah@poolmatch.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Zone Assignment */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-purple-600" />
              Zone Assignment
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Select Zone <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.zoneId}
                onChange={(e) => setFormData({ ...formData, zoneId: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none appearance-none"
              >
                <option value="">Select a zone...</option>
                {availableZones.map(zone => (
                  <option key={zone.id} value={zone.id}>
                    {zone.name}, {zone.country} ({zone.cities.length} cities)
                  </option>
                ))}
              </select>
              {availableZones.length === 0 && (
                <p className="text-sm text-amber-600 mt-2">
                  All zones already have assigned partners. Create a new zone or reassign an existing partner.
                </p>
              )}
              {selectedZone && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg text-sm">
                  <p className="text-gray-700">
                    <span className="font-medium">Cities:</span> {selectedZone.cities.join(', ')}
                  </p>
                  <p className="text-gray-700 mt-1">
                    <span className="font-medium">Labor Multiplier:</span> {selectedZone.laborMultiplier}×
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Commission Rate */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Percent className="w-5 h-5 text-green-600" />
              Commission Rate
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Partner Commission Rate (%) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="5"
                max="20"
                step="0.5"
                required
                value={formData.commissionRate}
                onChange={(e) => setFormData({ ...formData, commissionRate: parseFloat(e.target.value) })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none"
              />
              <p className="text-xs text-gray-500 mt-1.5">
                Default is 10%. Partner receives this percentage of transaction value. Provider gets 85%, Platform gets 5%.
              </p>
              <div className="mt-3 p-4 bg-purple-50 rounded-lg">
                <p className="text-sm font-medium text-purple-900 mb-2">Commission Breakdown (Example: $1,000 transaction)</p>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-purple-700">Provider (85%):</span>
                    <span className="font-semibold text-purple-900">$850.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-700">Partner ({formData.commissionRate}%):</span>
                    <span className="font-semibold text-purple-900">${(1000 * (formData.commissionRate / 100)).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-700">Platform (5%):</span>
                    <span className="font-semibold text-purple-900">$50.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 p-6 bg-gray-50">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-2.5 text-gray-700 font-medium hover:bg-gray-200 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={availableZones.length === 0}
              className="px-6 py-2.5 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Check className="w-5 h-5" />
              Assign Partner
            </button>
          </div>
        </motion.form>
      </div>
    </DashboardLayout>
  );
}
