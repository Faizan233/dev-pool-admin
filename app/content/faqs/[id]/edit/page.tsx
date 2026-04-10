'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  HelpCircle,
  Check,
  Info,
  Type,
  Hash,
  Layers
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockFAQs } from '@/lib/mockData';

export default function EditFAQPage() {
  const router = useRouter();
  const params = useParams();
  const faqId = params.id as string;

  const faq = mockFAQs.find(f => f.id === faqId);

  const [formData, setFormData] = useState({
    question: faq?.question || '',
    answer: faq?.answer || '',
    category: faq?.category || 'General',
    order: faq?.order || 1,
    status: (faq?.status || 'active') as 'active' | 'inactive'
  });

  const categories = ['General', 'Orders', 'Payments', 'Providers', 'Account', 'Shipping', 'Returns'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updating FAQ:', faqId, formData);
    router.push('/content');
  };

  if (!faq) {
    return (
      <DashboardLayout>
        <div className="max-w-3xl mx-auto text-center py-12">
          <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-gray-900 mb-2">FAQ Not Found</h2>
          <p className="text-gray-500 mb-4">The FAQ you are looking for does not exist.</p>
          <button
            onClick={() => router.push('/content')}
            className="px-4 py-2 bg-admin-primary text-white rounded-lg hover:bg-admin-primary/90"
          >
            Back to Content
          </button>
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
            onClick={() => router.push('/content')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Content
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-admin-primary/10 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-admin-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Edit FAQ</h1>
              <p className="text-gray-600">Update question and answer details</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-900 mb-1">Editing FAQ</p>
              <p className="text-sm text-blue-700">
                Changes to active FAQs will be visible to users immediately.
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
          {/* Question & Answer */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Type className="w-5 h-5 text-admin-primary" />
              Question & Answer
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Question <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  placeholder="e.g., How do I track my order?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Answer <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.answer}
                  onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none resize-none"
                  placeholder="Provide a detailed answer to the question..."
                />
                <p className="text-xs text-gray-500 mt-1.5">
                  {formData.answer.length} characters
                </p>
              </div>
            </div>
          </div>

          {/* Organization */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-admin-primary" />
              Organization
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                >
                  {categories.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Sort Order <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="number"
                    required
                    min={1}
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 1 })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1.5">
                  Lower numbers appear first within the category.
                </p>
              </div>
            </div>
          </div>

          {/* Status */}
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Status</h2>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  checked={formData.status === 'active'}
                  onChange={() => setFormData({ ...formData, status: 'active' })}
                  className="w-4 h-4 text-admin-primary focus:ring-admin-primary"
                />
                <span className="text-sm font-medium text-gray-700">Active</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  checked={formData.status === 'inactive'}
                  onChange={() => setFormData({ ...formData, status: 'inactive' })}
                  className="w-4 h-4 text-admin-primary focus:ring-admin-primary"
                />
                <span className="text-sm font-medium text-gray-700">Inactive</span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 p-6 bg-gray-50">
            <button
              type="button"
              onClick={() => router.push('/content')}
              className="px-6 py-2.5 text-gray-700 font-medium hover:bg-gray-200 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-admin-primary text-white font-semibold rounded-xl hover:bg-admin-primary/90 transition-colors flex items-center gap-2"
            >
              <Check className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        </motion.form>
      </div>
    </DashboardLayout>
  );
}
