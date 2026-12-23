import { useState } from "react";
import { Link } from "react-router-dom";
import { useGetAdminQuoteRequestsQuery } from "@/store/api/admin-api";
import {
  FileSpreadsheet,
  Search,
  Eye,
  Paperclip,
  Loader2,
} from "lucide-react";
import { formatDate } from "@/utils";

export default function AdminQuoteRequestsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = useGetAdminQuoteRequestsQuery({
    search: searchTerm || undefined,
    status: statusFilter || undefined,
    page,
    limit: 15,
  });

  const quotes = data?.items || [];
  const totalPages = data?.totalPages || 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="w-6 h-6 text-blue-600" /> Customer Quotation Requests
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review incoming print inquiries, examine prepress files, and track estimator responses.
          </p>
        </div>
      </div>

      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative flex items-center lg:col-span-2">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            type="text"
            placeholder="Search by reference (e.g. IP-2026), customer name, or email..."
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
            <option value="new">New (Awaiting Review)</option>
            <option value="under_review">Under Review</option>
            <option value="awaiting_customer">Awaiting Customer</option>
            <option value="responded">Responded / Quoted</option>
            <option value="closed">Closed / Archived</option>
            <option value="spam">Spam / Rejected</option>
          </select>
        </div>

        <div className="flex items-center justify-end">
          <span className="text-xs font-mono text-slate-500">
            Total Inquiries: <strong className="text-slate-900">{data?.total || 0}</strong>
          </span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {isLoading || isFetching ? (
          <div className="p-12 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
            <p className="text-xs text-slate-500">Loading quotation queue...</p>
          </div>
        ) : quotes.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase font-mono tracking-wider text-[11px] border-b border-slate-100">
                <tr>
                  <th className="py-3 px-4">Ref Number</th>
                  <th className="py-3 px-4">Customer Details</th>
                  <th className="py-3 px-4">Service & Specs</th>
                  <th className="py-3 px-4">Artwork</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Submitted</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quotes.map((q: any) => {
                  const statusColor =
                    q.status === "new"
                      ? "bg-amber-100 text-amber-800 border-amber-200"
                      : q.status === "under_review"
                      ? "bg-blue-100 text-blue-800 border-blue-200"
                      : q.status === "responded"
                      ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                      : q.status === "awaiting_customer"
                      ? "bg-purple-100 text-purple-800 border-purple-200"
                      : "bg-slate-100 text-slate-700 border-slate-200";

                  const attachmentCount = q.attachments?.length || 0;

                  return (
                    <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <span className="font-mono font-bold text-blue-600 block text-xs">
                          {q.reference_number}
                        </span>
                        {q.company_name && (
                          <span className="text-[11px] text-slate-500 font-medium truncate block max-w-[120px]">
                            {q.company_name}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-slate-900">{q.customer_name}</p>
                        <p className="text-[11px] text-slate-500">{q.customer_email}</p>
                        <p className="text-[11px] text-slate-400 font-mono">{q.customer_phone}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-800">
                          {q.service_name_snapshot || "Custom Spec"}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Qty: <strong>{q.quantity || "TBD"}</strong>
                          {q.width && q.height && (
                            <span> • {q.width}×{q.height} {q.measurement_unit || "mm"}</span>
                          )}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        {attachmentCount > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                            <Paperclip className="w-3 h-3" /> {attachmentCount} File{attachmentCount > 1 ? "s" : ""}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">No file</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border capitalize ${statusColor}`}>
                          {q.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 text-[11px] whitespace-nowrap">
                        {formatDate(q.created_at)}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <Link
                          to={`/quote-requests/${q.id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-semibold transition-colors shadow-xs"
                        >
                          <Eye className="w-3.5 h-3.5" /> Open
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-slate-500 text-xs">
            <FileSpreadsheet className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            No quotation requests found matching the search criteria.
          </div>
        )}

        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">
              Page {page} of {totalPages}
            </span>
            <div className="space-x-1">
              <button
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage(page + 1)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
