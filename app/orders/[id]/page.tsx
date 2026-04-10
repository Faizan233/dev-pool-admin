'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  Package,
  CreditCard,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCw,
  Truck,
  MapPin,
  User,
  Briefcase,
  FileText,
  Loader2
} from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { mockOrders, Order, OrderStatus, PaymentStatus } from '@/lib/mockData';

const orderStatusStyle: Record<OrderStatus, { color: string; bg: string; icon: React.ReactNode }> = {
  pending: { color: 'text-yellow-700', bg: 'bg-yellow-100', icon: <Clock className="w-4 h-4" /> },
  confirmed: { color: 'text-blue-700', bg: 'bg-blue-100', icon: <CheckCircle className="w-4 h-4" /> },
  in_progress: { color: 'text-purple-700', bg: 'bg-purple-100', icon: <Truck className="w-4 h-4" /> },
  completed: { color: 'text-green-700', bg: 'bg-green-100', icon: <CheckCircle className="w-4 h-4" /> },
  cancelled: { color: 'text-red-700', bg: 'bg-red-100', icon: <XCircle className="w-4 h-4" /> },
  refunded: { color: 'text-orange-700', bg: 'bg-orange-100', icon: <RefreshCw className="w-4 h-4" /> }
};

const paymentStatusStyle: Record<PaymentStatus, { color: string; bg: string }> = {
  pending: { color: 'text-yellow-700', bg: 'bg-yellow-100' },
  paid: { color: 'text-green-700', bg: 'bg-green-100' },
  failed: { color: 'text-red-700', bg: 'bg-red-100' },
  refunded: { color: 'text-orange-700', bg: 'bg-orange-100' }
};

function getTimelineIndex(status: OrderStatus, timeline: { status: OrderStatus; label: string }[]): number {
  if (status === 'cancelled' || status === 'refunded') return -1;
  return timeline.findIndex(s => s.status === status);
}

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const t = useTranslations('orders');
  const orderId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    // In real app, fetch from API
    const found = mockOrders.find(o => o.id === orderId);
    setOrder(found || null);
    setLoading(false);
  }, [orderId]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 text-admin-primary animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (!order) {
    return (
      <DashboardLayout>
        <div className="max-w-3xl mx-auto text-center py-16">
          <p className="text-gray-500 text-lg">{t('orderNotFound')}</p>
          <button
            onClick={() => router.push('/orders')}
            className="mt-4 px-4 py-2 text-admin-primary hover:underline"
          >
            {t('backToOrders')}
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const statusTimeline: { status: OrderStatus; label: string }[] = [
    { status: 'pending', label: t('orderPlaced') },
    { status: 'confirmed', label: t('orderConfirmed') },
    { status: 'in_progress', label: t('status.in_progress') },
    { status: 'completed', label: t('status.completed') }
  ];

  const orderStatus = orderStatusStyle[order.status];
  const paymentStatus = paymentStatusStyle[order.paymentStatus];
  const currentTimelineIdx = getTimelineIndex(order.status, statusTimeline);

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <button
          onClick={() => router.push('/orders')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToOrders')}
        </button>

        {/* Order Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-admin-primary/10 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-admin-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{order.orderNumber}</h1>
                  <p className="text-gray-500">
                    {t('placedOn', { date: new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3 flex-wrap">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${orderStatus.bg} ${orderStatus.color}`}>
                  {orderStatus.icon}
                  {t(`status.${order.status}`)}
                </span>
                <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium ${paymentStatus.bg} ${paymentStatus.color}`}>
                  {t(`payment.${order.paymentStatus}`)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">{t('orderTotal')}</p>
              <p className="text-3xl font-bold text-gray-900">${order.total.toLocaleString()}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Customer Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl border border-gray-200 p-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              {t('customerInfo')}
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">{t('name')}</p>
                <p className="font-medium text-gray-900">{order.customerName}</p>
              </div>
              {order.deliveryAddress && (
                <div>
                  <p className="text-sm text-gray-500">{t('deliveryAddress')}</p>
                  <div className="flex items-start gap-2 mt-1">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-900">{order.deliveryAddress}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Provider Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl border border-gray-200 p-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-purple-600" />
              {t('providerInfo')}
            </h2>
            {order.providerName ? (
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">{t('company')}</p>
                  <p className="font-medium text-gray-900">{order.providerName}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <Briefcase className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">{t('noProvider')}</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Order Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl border border-gray-200 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Package className="w-5 h-5 text-admin-primary" />
              {t('orderItems')}
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity} x ${item.price.toLocaleString()}</p>
                  </div>
                </div>
                <p className="font-semibold text-gray-900">${(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Payment Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-green-600" />
            {t('paymentDetails')}
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-gray-600">
              <span>{t('paymentMethod')}</span>
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                <span className="font-medium text-gray-900">{order.paymentMethod}</span>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-3 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>{t('subtotal')}</span>
                <span>${order.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{t('tax')}</span>
                <span>${order.tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200">
                <span>{t('fields.total')}</span>
                <span>${order.total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Status Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-600" />
            {t('orderTimeline')}
          </h2>

          {(order.status === 'cancelled' || order.status === 'refunded') ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{t('orderPlaced')}</p>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
              </div>
              <div className="ml-4 border-l-2 border-gray-200 h-6" />
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 ${order.status === 'cancelled' ? 'bg-red-100' : 'bg-orange-100'} rounded-full flex items-center justify-center`}>
                  {order.status === 'cancelled' ? (
                    <XCircle className="w-4 h-4 text-red-600" />
                  ) : (
                    <RefreshCw className="w-4 h-4 text-orange-600" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {order.status === 'cancelled' ? t('orderCancelled') : t('orderRefunded')}
                  </p>
                  <p className="text-sm text-gray-500">{new Date(order.updatedAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              {statusTimeline.map((step, idx) => {
                const isCompleted = idx <= currentTimelineIdx;
                const isCurrent = idx === currentTimelineIdx;

                return (
                  <div key={step.status} className="flex-1 flex flex-col items-center relative">
                    {/* Connector line */}
                    {idx > 0 && (
                      <div className={`absolute top-4 right-1/2 w-full h-0.5 ${
                        idx <= currentTimelineIdx ? 'bg-admin-primary' : 'bg-gray-200'
                      }`} />
                    )}
                    {/* Circle */}
                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${
                      isCompleted
                        ? 'bg-admin-primary text-white'
                        : 'bg-gray-200 text-gray-400'
                    } ${isCurrent ? 'ring-4 ring-admin-primary/20' : ''}`}>
                      {isCompleted ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Clock className="w-4 h-4" />
                      )}
                    </div>
                    <p className={`text-xs mt-2 font-medium text-center ${
                      isCompleted ? 'text-admin-primary' : 'text-gray-400'
                    }`}>
                      {step.label}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Notes */}
        {order.notes && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
          >
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-yellow-900 mb-1">{t('orderNotes')}</p>
                <p className="text-sm text-yellow-800">{order.notes}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('actions')}</h2>
          <div className="flex items-center gap-3 flex-wrap">
            {order.status === 'pending' && (
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <CheckCircle className="w-4 h-4" />
                {t('confirmOrder')}
              </button>
            )}
            {order.status === 'confirmed' && (
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                <Truck className="w-4 h-4" />
                {t('markInProgress')}
              </button>
            )}
            {order.status === 'in_progress' && (
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <CheckCircle className="w-4 h-4" />
                {t('markCompleted')}
              </button>
            )}
            {['pending', 'confirmed'].includes(order.status) && (
              <button className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                <XCircle className="w-4 h-4" />
                {t('cancelOrder')}
              </button>
            )}
            {order.paymentStatus === 'paid' && order.status !== 'refunded' && (
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                <RefreshCw className="w-4 h-4" />
                {t('issueRefund')}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
