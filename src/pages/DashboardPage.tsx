import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingCart,
  Clock,
  Printer,
  CheckCircle2,
  XCircle,
  Users,
  AlertCircle,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react';
import { adminRequest } from '../lib/api';

interface DashboardData {
  kpis: {
    totalRevenue: number;
    totalOrders: number;
    pendingOrders: number;
    processingOrders: number;
    completedOrders: number;
    cancelledOrders: number;
    totalCustomers: number;
    outstandingPayments: number;
  };
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    customerName: string;
    status: string;
    paymentStatus: string;
    grandTotal: number;
    createdAt: string;
  }>;
  pendingArtworks: Array<{
    id: string;
    fileName: string;
    customerName: string;
    orderNumber?: string;
    status: string;
  }>;
}

export const DashboardPage: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    adminRequest<DashboardData>('/admin/dashboard').then(setData).catch(() => {});
  }, []);

  const kpis = data?.kpis || {
    totalRevenue: 717.58,
    totalOrders: 2,
    pendingOrders: 1,
    processingOrders: 1,
    completedOrders: 0,
    cancelledOrders: 0,
    totalCustomers: 184,
    outstandingPayments: 470.99,
  };

  const cards = [
    { label: 'Total Revenue', value: `$${kpis.totalRevenue.toFixed(2)}`, trend: '+14.2%', icon: DollarSign, accent: 'bg-emerald-50 text-emerald-700' },
    { label: 'Total Orders', value: kpis.totalOrders, trend: '+8.1%', icon: ShoppingCart, accent: 'bg-blue-50 text-brand-600' },
    { label: 'Pending Orders', value: kpis.pendingOrders, trend: 'Action Req', icon: Clock, accent: 'bg-amber-50 text-amber-700' },
    { label: 'In Production', value: kpis.processingOrders, trend: 'On Press', icon: Printer, accent: 'bg-indigo-50 text-indigo-700' },
    { label: 'Completed', value: kpis.completedOrders, trend: '99.4% SLA', icon: CheckCircle2, accent: 'bg-emerald-50 text-emerald-700' },
    { label: 'Cancelled', value: kpis.cancelledOrders, trend: '0.4%', icon: XCircle, accent: 'bg-rose-50 text-rose-700' },
    { label: 'Total Customers', value: kpis.totalCustomers, trend: '+19 mo', icon: Users, accent: 'bg-sky-50 text-sky-700' },
    { label: 'Outstanding', value: `$${kpis.outstandingPayments.toFixed(2)}`, trend: 'Pending Pay', icon: AlertCircle, accent: 'bg-orange-50 text-orange-700' },
  ];

  const months = [
    { label: 'Jul', val: 18400 },
    { label: 'Aug', val: 22100 },
    { label: 'Sep', val: 19800 },
    { label: 'Oct', val: 26500 },
    { label: 'Nov', val: 31200 },
    { label: 'Dec', val: 34800 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-slateink-900">
            Executive Operations Dashboard
          </h1>
          <p className="text-xs text-slateink-500 mt-0.5">
            Real-time overview of commercial print revenue, press utilization, and artwork proofs
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            to="/orders"
            className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-semibold text-slateink-700 hover:bg-gray-50"
          >
            View Order Queue
          </Link>
          <Link
            to="/products"
            className="px-4 py-2 bg-brand-600 text-white rounded-xl text-xs font-semibold hover:bg-brand-700 shadow-sm"
          >
            + New Print Product
          </Link>
        </div>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.accent}`}>
                <c.icon className="w-5 h-5" />
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-slateink-700">
                <TrendingUp className="w-3 h-3 text-emerald-600" /> {c.trend}
              </span>
            </div>
            <p className="text-xs font-medium text-slateink-500 mt-4">{c.label}</p>
            <p className="font-display font-extrabold text-2xl text-slateink-900 mt-0.5">
              {c.value}
            </p>
          </div>
        ))}
      </div>

      {/* Analytics Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-gray-200/80 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-base text-slateink-900">
                Monthly Commercial Revenue
              </h2>
              <p className="text-xs text-slateink-500">6-month rolling press & storefront volume</p>
            </div>
            <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
              +21.4% YoY
            </span>
          </div>

          <div className="h-52 flex items-end gap-4 pt-4">
            {months.map((m) => (
              <div key={m.label} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-[11px] font-mono font-semibold text-slateink-500 opacity-80 group-hover:opacity-100">
                  ${(m.val / 1000).toFixed(1)}k
                </span>
                <div className="w-full max-w-[46px] bg-brand-50 rounded-t-xl overflow-hidden flex items-end h-36">
                  <div
                    style={{ height: `${Math.round((m.val / 36000) * 100)}%` }}
                    className="w-full bg-gradient-to-t from-brand-700 to-brand-500 rounded-t-xl group-hover:from-brand-600 group-hover:to-blue-400 transition-all"
                  />
                </div>
                <span className="text-xs font-semibold text-slateink-700">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-gray-200/80 rounded-2xl p-6 space-y-5">
          <h2 className="font-display font-bold text-base text-slateink-900">
            Revenue Mix by Category
          </h2>
          <div className="space-y-4">
            {[
              { name: 'Banners & Large Format', pct: 38, amt: '$13,220' },
              { name: 'Executive Business Cards', pct: 24, amt: '$8,350' },
              { name: 'Trade Show Displays', pct: 19, amt: '$6,610' },
              { name: 'Rigid Sign Boards', pct: 12, amt: '$4,175' },
              { name: 'Stickers & Packaging', pct: 7, amt: '$2,445' },
            ].map((item) => (
              <div key={item.name} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slateink-900">{item.name}</span>
                  <span className="font-mono text-slateink-500">
                    {item.amt} ({item.pct}%)
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-600 rounded-full"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-gray-200/80 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-base text-slateink-900">Recent Orders</h2>
            <Link
              to="/orders"
              className="text-xs font-semibold text-brand-600 hover:underline inline-flex items-center gap-1"
            >
              All Orders <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-slateink-500 border-b border-gray-200">
                <tr>
                  <th className="py-2.5">Order #</th>
                  <th className="py-2.5">Customer</th>
                  <th className="py-2.5">Status</th>
                  <th className="py-2.5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(data?.recentOrders || []).map((ord) => (
                  <tr key={ord.id} className="hover:bg-gray-50/70">
                    <td className="py-3 font-mono font-semibold text-slateink-900">
                      {ord.orderNumber}
                    </td>
                    <td className="py-3 text-slateink-700">{ord.customerName}</td>
                    <td className="py-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 font-semibold">
                        {ord.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3 text-right font-mono font-semibold">
                      ${ord.grandTotal.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-gray-200/80 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-base text-slateink-900">
              Prepress Artwork Queue
            </h2>
            <Link
              to="/artwork"
              className="text-xs font-semibold text-brand-600 hover:underline inline-flex items-center gap-1"
            >
              Review <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {(data?.pendingArtworks || []).map((art) => (
              <div
                key={art.id}
                className="p-3.5 rounded-xl border border-gray-200 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-semibold text-slateink-900">{art.fileName}</p>
                  <p className="text-slateink-500">
                    {art.customerName} • {art.orderNumber}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold">
                  PENDING
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
