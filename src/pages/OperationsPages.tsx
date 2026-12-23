import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RefreshCw,
  AlertTriangle,
  Download,
  Save,
} from 'lucide-react';
import { adminRequest } from '../lib/api';

interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  status: string;
  paymentStatus: string;
  paymentProvider: string;
  transactionRef?: string;
  grandTotal: number;
}

interface ArtworkFile {
  id: string;
  fileName: string;
  customerName?: string;
  orderNumber?: string;
  status: string;
  adminNotes?: string;
}

export const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [filter, setFilter] = useState('ALL');

  const load = () => {
    void adminRequest<OrderRecord[]>('/orders').then(setOrders).catch(() => {});
  };
  useEffect(load, []);

  const updateStatus = async (id: string, status: string) => {
    await adminRequest(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
    load();
  };

  const filtered = filter === 'ALL' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display font-bold text-2xl text-slateink-900">Order Management</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 text-xs bg-white border border-gray-200 rounded-xl"
        >
          <option value="ALL">All Statuses</option>
          <option value="NEW_ORDER">New Order</option>
          <option value="PAYMENT_PENDING">Payment Pending</option>
          <option value="ARTWORK_REVIEW">Artwork Review</option>
          <option value="PRINTING">Printing</option>
          <option value="SHIPPED">Shipped</option>
          <option value="DELIVERED">Delivered</option>
        </select>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-slateink-500 border-b border-gray-200">
            <tr>
              <th className="px-5 py-3.5">Order #</th>
              <th className="px-5 py-3.5">Customer</th>
              <th className="px-5 py-3.5">Payment</th>
              <th className="px-5 py-3.5">Total</th>
              <th className="px-5 py-3.5">Lifecycle Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((ord) => (
              <tr key={ord.id} className="hover:bg-gray-50/70">
                <td className="px-5 py-3.5 font-mono font-bold text-slateink-900">{ord.orderNumber}</td>
                <td className="px-5 py-3.5">{ord.customerName}</td>
                <td className="px-5 py-3.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 font-semibold">
                    {ord.paymentStatus}
                  </span>
                </td>
                <td className="px-5 py-3.5 font-mono font-semibold">${ord.grandTotal.toFixed(2)}</td>
                <td className="px-5 py-3.5">
                  <select
                    value={ord.status}
                    onChange={(e) => updateStatus(ord.id, e.target.value)}
                    className="px-2.5 py-1.5 border border-gray-300 rounded-lg text-xs bg-white"
                  >
                    {[
                      'NEW_ORDER',
                      'PAYMENT_PENDING',
                      'PAYMENT_VERIFIED',
                      'ARTWORK_REVIEW',
                      'ARTWORK_APPROVED',
                      'PRODUCTION_QUEUE',
                      'PRINTING',
                      'QUALITY_CHECK',
                      'READY_FOR_DISPATCH',
                      'SHIPPED',
                      'DELIVERED',
                      'CANCELLED',
                      'REFUND_PROCESSING',
                      'REFUNDED',
                    ].map((s) => (
                      <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const ArtworkPage: React.FC = () => {
  const [artworks, setArtworks] = useState<ArtworkFile[]>([]);
  const load = () => {
    void adminRequest<ArtworkFile[]>('/artworks').then(setArtworks).catch(() => {});
  };
  useEffect(load, []);

  const review = async (id: string, status: string) => {
    const adminNotes = window.prompt(`Prepress note for ${status}:`) || '';
    await adminRequest(`/artworks/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, adminNotes }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-2xl text-slateink-900">Prepress Artwork Review</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {artworks.map((a) => (
          <div key={a.id} className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-sm text-slateink-900">{a.fileName}</p>
                <p className="text-xs text-slateink-500">{a.customerName} • {a.orderNumber || 'Draft'}</p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100">
                {a.status.replace(/_/g, ' ')}
              </span>
            </div>
            {a.adminNotes && <p className="text-xs bg-gray-50 p-2.5 rounded-xl">{a.adminNotes}</p>}
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => review(a.id, 'APPROVED')} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Approve
              </button>
              <button type="button" onClick={() => review(a.id, 'REVISION_REQUESTED')} className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-semibold inline-flex items-center gap-1">
                <RefreshCw className="w-3.5 h-3.5" /> Revision
              </button>
              <button type="button" onClick={() => review(a.id, 'REJECTED')} className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold inline-flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5" /> Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PaymentsPage: React.FC = () => {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  useEffect(() => {
    void adminRequest<OrderRecord[]>('/orders').then(setOrders).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-2xl text-slateink-900">
        Payments & Reference Gateway
      </h1>
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex gap-3">
        <AlertTriangle className="w-5 h-5 shrink-0 text-amber-700" />
        <div>
          <p className="font-bold">Image LED Solutions Reference Payment Compliance</p>
          <p className="mt-0.5">
            Only verified payment providers from <code>https://imageledsolutions.com/</code> are
            supported. Unverified providers are excluded pending reference checkout screenshots.
          </p>
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-slateink-500 border-b border-gray-200">
            <tr>
              <th className="px-5 py-3.5">Transaction Ref</th>
              <th className="px-5 py-3.5">Order #</th>
              <th className="px-5 py-3.5">Provider</th>
              <th className="px-5 py-3.5">Amount</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="px-5 py-3.5 font-mono">{o.transactionRef}</td>
                <td className="px-5 py-3.5 font-mono font-semibold">{o.orderNumber}</td>
                <td className="px-5 py-3.5 font-mono">{o.paymentProvider}</td>
                <td className="px-5 py-3.5 font-mono font-semibold">${o.grandTotal.toFixed(2)}</td>
                <td className="px-5 py-3.5 font-semibold text-amber-700">{o.paymentStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const CmsPage: React.FC = () => {
  const [headline, setHeadline] = useState('Bring Your Ideas to Life with Premium Printing.');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    void adminRequest<{ hero: { headline: string } }>('/cms')
      .then((d) => setHeadline(d.hero.headline))
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await adminRequest('/cms', { method: 'PUT', body: JSON.stringify({ hero: { headline } }) });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="font-display font-bold text-2xl text-slateink-900">Website CMS</h1>
      <form onSubmit={handleSave} className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
        <label className="block text-xs font-semibold text-slateink-700">Homepage Hero Headline</label>
        <input value={headline} onChange={(e) => setHeadline(e.target.value)} className="w-full px-3.5 py-2.5 text-sm border rounded-xl" />
        <div className="flex items-center gap-3">
          <button type="submit" className="px-4 py-2 bg-brand-600 text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5">
            <Save className="w-4 h-4" /> Publish to Storefront
          </button>
          {saved && <span className="text-xs text-emerald-700 font-semibold">Published!</span>}
        </div>
      </form>
    </div>
  );
};

export const GenericModulePage: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => {
  const exportCsv = () => {
    const csv = `Module,Status,Timestamp\n${title},Operational,${new Date().toISOString()}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${title.toLowerCase().replace(/\s+/g, '-')}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-slateink-900">{title}</h1>
          <p className="text-xs text-slateink-500">{subtitle}</p>
        </div>
        <button type="button" onClick={exportCsv} className="px-3.5 py-2 bg-white border border-gray-200 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-gray-50">
          <Download className="w-3.5 h-3.5" /> Export CSV
        </button>
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 text-sm text-slateink-700">
        Enterprise <strong>{title}</strong> workspace connected to <code>@idea-print/api</code>.
      </div>
    </div>
  );
};
