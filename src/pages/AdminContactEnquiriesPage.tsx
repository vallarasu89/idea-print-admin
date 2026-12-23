import React, { useState } from "react";
import {
  useGetAdminContactEnquiriesQuery,
  useUpdateContactEnquiryMutation,
} from "@/store/api/admin-api";
import {
  Mail,
  Search,
  CheckCircle2,
  Eye,
  X,
  Save,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { formatDate } from "@/utils";

export default function AdminContactEnquiriesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const { data, isLoading, isFetching, refetch } = useGetAdminContactEnquiriesQuery(
    statusFilter || undefined
  );

  const [updateEnquiry, { isLoading: isUpdating }] = useUpdateContactEnquiryMutation();

  const [selectedEnquiry, setSelectedEnquiry] = useState<any | null>(null);
  const [editStatus, setEditStatus] = useState("new");
  const [editNotes, setEditNotes] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const openDetailModal = (enq: any) => {
    setSelectedEnquiry(enq);
    setEditStatus(enq.status || "new");
    setEditNotes(enq.admin_notes || "");
    setSaveSuccess(false);
    setSaveError(null);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnquiry) return;
    setSaveSuccess(false);
    setSaveError(null);

    try {
      await updateEnquiry({
        id: selectedEnquiry.id,
        status: editStatus,
        admin_notes: editNotes,
      }).unwrap();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      refetch();
    } catch (err: any) {
      setSaveError(err?.data?.message || "Failed to update enquiry.");
    }
  };

  const enquiries = (data as any[]) || [];

  const filteredEnquiries = enquiries.filter(
    (e: any) =>
      e.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.subject?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Mail className="w-6 h-6 text-yellow-600" /> General Customer Inquiries
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review general messages, questions, and correspondence submitted via the contact page.
          </p>
        </div>
      </div>

      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative flex items-center sm:col-span-2">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            type="text"
            placeholder="Search by name, email, or subject..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Statuses</option>
            <option value="new">New (Unread)</option>
            <option value="in_progress">In Progress</option>
            <option value="replied">Replied</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {isLoading || isFetching ? (
          <div className="p-12 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
            <p className="text-xs text-slate-500">Loading customer inquiries...</p>
          </div>
        ) : filteredEnquiries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase font-mono tracking-wider text-[11px] border-b border-slate-100">
                <tr>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Message Snippet</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEnquiries.map((enq: any) => {
                  const statusColor =
                    enq.status === "new"
                      ? "bg-amber-100 text-amber-800 border-amber-200"
                      : enq.status === "in_progress"
                      ? "bg-blue-100 text-blue-800 border-blue-200"
                      : enq.status === "replied"
                      ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                      : "bg-slate-100 text-slate-700 border-slate-200";

                  return (
                    <tr key={enq.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-slate-900 block">{enq.name}</span>
                        <span className="text-[11px] text-slate-500">{enq.email}</span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-800">{enq.subject}</td>
                      <td className="py-3.5 px-4 text-slate-600 max-w-xs truncate">{enq.message}</td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border capitalize ${statusColor}`}>
                          {enq.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 text-[11px] whitespace-nowrap">{formatDate(enq.created_at)}</td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          onClick={() => openDetailModal(enq)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" /> Read
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-slate-500 text-xs">
            <Mail className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            No inquiries matching filters.
          </div>
        )}
      </div>

      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Customer Inquiry</h2>
                <p className="text-xs text-slate-500">Received {formatDate(selectedEnquiry.created_at)}</p>
              </div>
              <button onClick={() => setSelectedEnquiry(null)} className="p-1 text-slate-400 hover:text-slate-600 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-700">From:</span>
                  <span className="text-slate-900 font-bold">{selectedEnquiry.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-700">Email:</span>
                  <a
                    href={`mailto:${selectedEnquiry.email}?subject=Re:%20${encodeURIComponent(selectedEnquiry.subject)}`}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    {selectedEnquiry.email}
                  </a>
                </div>
                {selectedEnquiry.phone && (
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700">Phone:</span>
                    <span className="font-mono text-slate-800">{selectedEnquiry.phone}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                  <span className="font-semibold text-slate-700">Subject:</span>
                  <span className="font-bold text-slate-900">{selectedEnquiry.subject}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Message Content</label>
                <div className="p-4 bg-slate-50 rounded-xl text-xs text-slate-800 leading-relaxed whitespace-pre-wrap border border-slate-200">
                  {selectedEnquiry.message}
                </div>
              </div>

              <form onSubmit={handleUpdate} className="space-y-4 pt-4 border-t border-slate-100">
                {saveSuccess && (
                  <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Status updated successfully</span>
                  </div>
                )}

                {saveError && (
                  <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{saveError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Update Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="new">New (Unread)</option>
                    <option value="in_progress">In Progress</option>
                    <option value="replied">Replied</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Internal Admin Notes</label>
                  <textarea
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="e.g. Sent response via direct email on 21/10/2026..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <a
                    href={`mailto:${selectedEnquiry.email}?subject=Re:%20${encodeURIComponent(selectedEnquiry.subject)}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold border border-blue-200 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" /> Open Email Client
                  </a>

                  <button
                    type="submit"
                    disabled={isUpdating}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-60"
                  >
                    {isUpdating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                    Save Notes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
