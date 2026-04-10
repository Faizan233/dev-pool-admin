'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import {
  Activity,
  Server,
  Database,
  HardDrive,
  Globe,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Mail,
  Phone,
  FileText,
  Send,
  Search,
  ExternalLink,
  CheckCircle,
  AlertTriangle,
  XCircle
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

interface SystemService {
  name: string;
  status: 'operational' | 'degraded' | 'down';
  uptime: string;
  icon: typeof Server;
}

const mockSystemServices: SystemService[] = [
  { name: 'API Server', status: 'operational', uptime: '99.98%', icon: Server },
  { name: 'Database', status: 'operational', uptime: '99.99%', icon: Database },
  { name: 'Storage', status: 'degraded', uptime: '98.50%', icon: HardDrive },
  { name: 'CDN', status: 'operational', uptime: '99.95%', icon: Globe }
];

const mockFAQs: FAQ[] = [
  {
    id: '1',
    question: 'How do I approve a new provider?',
    answer: 'Navigate to Providers in the sidebar, find the pending provider, and click "Review". Verify their credentials, license, and insurance documents, then click "Approve" or "Reject" with a reason.'
  },
  {
    id: '2',
    question: 'How do I manage user roles and permissions?',
    answer: 'Go to Users and select the user you want to modify. Click the role dropdown to change their role. Super admins can modify permissions for other admin accounts from Settings > Security.'
  },
  {
    id: '3',
    question: 'How do I handle a payment dispute?',
    answer: 'Go to Orders and find the disputed order. Click on it to view the details and payment history. Use the "Resolve Dispute" button to issue a refund, partial refund, or close the dispute with a note.'
  },
  {
    id: '4',
    question: 'How do I configure service zones?',
    answer: 'Navigate to Zones in the sidebar. You can create new zones by defining geographic boundaries, setting pricing multipliers, and assigning available providers to each zone.'
  },
  {
    id: '5',
    question: 'How do I generate platform analytics reports?',
    answer: 'Go to Analytics and select the date range and metrics you want to review. Click "Export" to download reports in CSV or PDF format. Scheduled reports can be configured in Settings > Notifications.'
  },
  {
    id: '6',
    question: 'How do I manage platform content and banners?',
    answer: 'Navigate to Content in the sidebar. Here you can create, edit, and schedule banners, push notifications, and FAQ entries. Each content item can be targeted to specific user segments.'
  }
];

export default function SupportPage() {
  const t = useTranslations('support');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('');
  const [ticketPriority, setTicketPriority] = useState('medium');
  const [ticketDescription, setTicketDescription] = useState('');

  const filteredFAQs = mockFAQs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'text-green-600';
      case 'degraded': return 'text-amber-500';
      case 'down': return 'text-red-600';
      default: return 'text-slate-500';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'operational': return 'bg-green-100';
      case 'degraded': return 'bg-amber-100';
      case 'down': return 'bg-red-100';
      default: return 'bg-slate-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational': return CheckCircle;
      case 'degraded': return AlertTriangle;
      case 'down': return XCircle;
      default: return Activity;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'operational': return t('statusOperational');
      case 'degraded': return t('statusDegraded');
      case 'down': return t('statusDown');
      default: return status;
    }
  };

  const allOperational = mockSystemServices.every(s => s.status === 'operational');

  const handleSubmitTicket = () => {
    if (!ticketSubject.trim() || !ticketDescription.trim() || !ticketCategory) return;
    setTicketSubject('');
    setTicketCategory('');
    setTicketPriority('medium');
    setTicketDescription('');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('title')}</h1>
          <p className="text-slate-500 mt-1">{t('subtitle')}</p>
        </div>

        {/* System Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-slate-700" />
              <h2 className="text-lg font-semibold text-slate-900">{t('systemStatus')}</h2>
            </div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${
              allOperational ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
            }`}>
              {allOperational ? (
                <><CheckCircle className="w-4 h-4" /> {t('allSystemsOperational')}</>
              ) : (
                <><AlertTriangle className="w-4 h-4" /> {t('someIssuesDetected')}</>
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockSystemServices.map((service, index) => {
              const ServiceIcon = service.icon;
              const StatusIcon = getStatusIcon(service.status);
              return (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-slate-50 rounded-xl"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 ${getStatusBg(service.status)} rounded-lg flex items-center justify-center`}>
                      <ServiceIcon className={`w-5 h-5 ${getStatusColor(service.status)}`} />
                    </div>
                    <StatusIcon className={`w-5 h-5 ${getStatusColor(service.status)}`} />
                  </div>
                  <p className="font-medium text-slate-900">{service.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className={`text-sm font-medium ${getStatusColor(service.status)}`}>
                      {getStatusLabel(service.status)}
                    </span>
                    <span className="text-xs text-slate-400">{t('uptime')}: {service.uptime}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="w-5 h-5 text-slate-700" />
            <h2 className="text-lg font-semibold text-slate-900">{t('faq')}</h2>
          </div>

          {/* Search */}
          <div className="relative max-w-md mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder={t('searchFAQ')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
            />
          </div>

          {/* FAQ List */}
          <div className="divide-y divide-gray-100">
            {filteredFAQs.map((faq) => (
              <div key={faq.id} className="py-3">
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <span className="font-medium text-slate-900">{faq.question}</span>
                  {expandedFAQ === faq.id ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFAQ === faq.id && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3 text-slate-600 text-sm leading-relaxed"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </div>
            ))}

            {filteredFAQs.length === 0 && (
              <div className="py-8 text-center">
                <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">{t('noFAQResults')}</p>
              </div>
            )}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <h2 className="text-lg font-semibold text-slate-900 mb-4">{t('contactSupport')}</h2>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{t('technicalSupport')}</p>
                  <a href="mailto:tech-support@poolmatch.com" className="text-admin-primary text-sm font-medium hover:underline">
                    tech-support@poolmatch.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{t('emergencyHotline')}</p>
                  <a href="tel:+1-800-555-0911" className="text-admin-primary text-sm font-medium hover:underline">
                    +1 (800) 555-0911
                  </a>
                  <p className="text-xs text-slate-400 mt-0.5">{t('available247')}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{t('documentation')}</p>
                  <button className="flex items-center gap-1 text-admin-primary text-sm font-medium hover:underline">
                    docs.poolmatch.com
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Submit Ticket Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
          >
            <h2 className="text-lg font-semibold text-slate-900 mb-4">{t('submitTicket')}</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {t('ticketSubject')}
                </label>
                <input
                  type="text"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  placeholder={t('ticketSubjectPlaceholder')}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    {t('ticketCategory')}
                  </label>
                  <select
                    value={ticketCategory}
                    onChange={(e) => setTicketCategory(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none appearance-none cursor-pointer"
                  >
                    <option value="">{t('selectCategory')}</option>
                    <option value="technical">{t('categoryTechnical')}</option>
                    <option value="billing">{t('categoryBilling')}</option>
                    <option value="users">{t('categoryUsers')}</option>
                    <option value="providers">{t('categoryProviders')}</option>
                    <option value="other">{t('categoryOther')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    {t('ticketPriority')}
                  </label>
                  <select
                    value={ticketPriority}
                    onChange={(e) => setTicketPriority(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none appearance-none cursor-pointer"
                  >
                    <option value="low">{t('priorityLow')}</option>
                    <option value="medium">{t('priorityMedium')}</option>
                    <option value="high">{t('priorityHigh')}</option>
                    <option value="urgent">{t('priorityUrgent')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  {t('ticketDescription')}
                </label>
                <textarea
                  rows={4}
                  value={ticketDescription}
                  onChange={(e) => setTicketDescription(e.target.value)}
                  placeholder={t('ticketDescriptionPlaceholder')}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-admin-primary focus:border-transparent outline-none resize-none"
                />
              </div>

              <button
                onClick={handleSubmitTicket}
                disabled={!ticketSubject.trim() || !ticketDescription.trim() || !ticketCategory}
                className="flex items-center gap-2 px-5 py-2.5 bg-admin-primary text-white font-semibold rounded-xl hover:bg-admin-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                {t('submitTicketBtn')}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
