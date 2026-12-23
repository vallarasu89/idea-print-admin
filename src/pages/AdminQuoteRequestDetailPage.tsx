import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  useGetAdminQuoteRequestByIdQuery,
  useUpdateQuoteRequestStatusMutation,
} from "@/store/api/admin-api";
import {
  ArrowLeft,
  Download,
  Paperclip,
  CheckCircle2,
  User,
  Mail,
  Calendar,
  Save,
  Loader2,
  AlertCircle,
  FileText,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { formatDate, formatBytes } from "@/utils";

export default function AdminQuoteRequestDetailPage() {
  const { id = "" } = useParams<{ id: string }>();

  const { data: quote, isLoading, isError, refetch } = useGetAdminQuoteRequestByIdQuery(id, {
    skip: !id,
  });
  const [updateStatus, { isLoading: isUpdating }] = useUpdateQuoteRequestStatusMutation();

  const [status, setStatus] = useState<string>("new");
  const [adminNotes, setAdminNotes] = useState<string>("");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (quote) {
      setStatus(quote.status || "new");
      setAdminNotes(quote.admin_notes || "");
    }
  }, [quote]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(false);
    setSaveError(null);

    try {
      await updateStatus({ id, status, admin_notes: adminNotes }).unwrap();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      refetch();
    } catch (err: any) {
      setSaveError(err?.data?.message || "Failed to update quote request status.");
    }
  };

  if (isLoading) {
    return (
      <div className="p-12 text-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
        <p className="text-xs text-slate-500">Loading quote request dossier...</p>
      </div>
    );
  }

  if (isError || !quote) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-lg mx-auto">
        <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-slate-900">Quotation Dossier Not Found</h2>
        <p className="text-xs text-slate-500 mt-1 mb-6">
          The requested quote reference could not be located in the database.
        </p>
        <Link
          to="/quote-requests"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Inquiries
        </Link>
      </div>
    );
  }

  const attachments = quote.attachments || [];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          to="/quote-requests"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Quotation Queue
        </Link>

        <span className="text-xs font-mono text-slate-400">
          Created: {formatDate(quote.created_at)}
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-slate-900 font-mono tracking-tight">
              {quote.reference_number}
            </h1>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase font-mono tracking-wider border ${
                quote.status === "new"
                  ? "bg-amber-100 text-amber-800 border-amber-200"
                  : quote.status === "under_review"
                  ? "bg-blue-100 text-blue-800 border-blue-200"
                  : quote.status === "responded"
                  ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                  : "bg-slate-100 text-slate-700 border-slate-200"
              }`}
            >
              {quote.status?.replace("_", " ")}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Service Requested:{" "}
            <strong className="text-slate-800">{quote.service_name_snapshot || "Custom Print Job"}</strong>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${quote.customer_email}?subject=Idea%20Print%20Quotation%20Estimate%20-%20${quote.reference_number}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-xs shadow-blue-600/30 transition-colors"
          >
            <Mail className="w-4 h-4" /> Email Customer Directly
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <User className="w-4 h-4 text-blue-600" /> Customer Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px] uppercase font-mono">Contact Name</span>
                <p className="font-bold text-slate-900 text-sm mt-0.5">{quote.customer_name}</p>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] uppercase font-mono">Company / Org</span>
                <p className="font-semibold text-slate-800 text-sm mt-0.5">
                  {quote.company_name || "Individual / Private"}
                </p>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] uppercase font-mono">Email Address</span>
                <a href={`mailto:${quote.customer_email}`} className="font-semibold text-blue-600 hover:underline mt-0.5 block">
                  {quote.customer_email}
                </a>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] uppercase font-mono">Telephone</span>
                <a href={`tel:${quote.customer_phone}`} className="font-mono text-slate-800 font-semibold mt-0.5 block">
                  {quote.customer_phone}
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Printer className="w-4 h-4 text-cyan-600" /> Print Requirements & Specifications
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Quantity</span>
                <span className="text-sm font-black text-slate-900 mt-1 block">
                  {quote.quantity ? `${quote.quantity} units` : "Not Specified"}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Dimensions</span>
                <span className="text-sm font-bold text-slate-900 mt-1 block">
                  {quote.width && quote.height
                    ? `${quote.width} × ${quote.height} ${quote.measurement_unit || "mm"}`
                    : "Standard"}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Paper / Stock</span>
                <span className="text-sm font-bold text-slate-900 mt-1 block truncate">
                  {quote.material_option || "Standard Production"}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Print Sides</span>
                <span className="text-sm font-bold text-slate-900 mt-1 block">
                  {quote.printing_sides || "Single Sided"}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Colour Mode</span>
                <span className="text-sm font-bold text-slate-900 mt-1 block">
                  {quote.colour_preference || "Full CMYK"}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 block text-[10px] uppercase font-mono">Fulfilment</span>
                <span className="text-sm font-bold text-slate-900 mt-1 block capitalize">
                  {quote.fulfilment_preference || "Standard Dispatch"}
                </span>
              </div>
            </div>

            {quote.finishing_options && (
              <div className="pt-2">
                <span className="text-slate-400 block text-[11px] uppercase font-mono mb-1">
                  Selected Finishing Options
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {Array.isArray(quote.finishing_options) ? (
                    quote.finishing_options.map((opt: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200"
                      >
                        {opt}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-700 font-mono">
                      {JSON.stringify(quote.finishing_options)}
                    </span>
                  )}
                </div>
              </div>
            )}

            {quote.preferred_completion_date && (
              <div className="pt-2 flex items-center gap-2 text-xs text-amber-800 bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                <Calendar className="w-4 h-4 shrink-0 text-amber-600" />
                <span>
                  Customer preferred completion deadline:{" "}
                  <strong>{formatDate(quote.preferred_completion_date)}</strong> (Informational)
                </span>
              </div>
            )}

            {quote.additional_requirements && (
              <div className="pt-2">
                <span className="text-slate-400 block text-[11px] uppercase font-mono mb-1">
                  Customer Notes & Brief
                </span>
                <div className="p-3.5 bg-slate-50 rounded-xl text-xs text-slate-800 leading-relaxed whitespace-pre-wrap border border-slate-100">
                  {quote.additional_requirements}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="flex items-center gap-2">
                <Paperclip className="w-4 h-4 text-pink-600" /> Uploaded Artwork Attachments ({attachments.length})
              </span>
              <span className="text-[11px] font-mono text-slate-400">Stored in Private Root</span>
            </h2>

            {attachments.length > 0 ? (
              <div className="space-y-2.5">
                {attachments.map((att: any) => {
                  const media = att.mediaAsset || att.MediaAsset || att;
                  if (!media || !media.id) return null;

                  return (
                    <div
                      key={att.id || media.id}
                      className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="text-xs font-bold text-slate-900 truncate">{media.original_filename}</p>
                          <p className="text-[10px] text-slate-500 font-mono">
                            {formatBytes(media.size_bytes)} • {media.detected_mime_type}
                          </p>
                        </div>
                      </div>

                      <a
                        href={`/api/v1/admin/media/${media.id}/download`}
                        download
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold transition-colors shrink-0 shadow-xs"
                      >
                        <Download className="w-3.5 h-3.5" /> Download File
                      </a>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-6 text-center text-slate-400 text-xs bg-slate-50 rounded-xl border border-dashed border-slate-200">
                Customer submitted this inquiry without initial artwork attachments.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Pipeline Management
            </h2>

            <form onSubmit={handleSave} className="space-y-4">
              {saveSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>Quote status and estimator notes saved!</span>
                </div>
              )}

              {saveError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{saveError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Inquiry Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="new">New (Awaiting Review)</option>
                  <option value="under_review">Under Review / Preflight</option>
                  <option value="awaiting_customer">Awaiting Customer Clarification</option>
                  <option value="responded">Responded / Formal Quote Sent</option>
                  <option value="closed">Closed / Archived</option>
                  <option value="spam">Spam / Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Internal Prepress / Estimating Notes
                </label>
                <p className="text-[10px] text-slate-400 mb-2">
                  Private notes for production staff. Never shown to customer.
                </p>
                <textarea
                  rows={6}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="e.g. Quoted $480 + GST for 1,000 units on 450gsm with velvet soft touch and gold foil. Artwork preflight passed 300DPI check."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={isUpdating}
                className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-xs disabled:opacity-60"
              >
                {isUpdating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving Changes...
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" /> Save Status & Notes
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 text-xs space-y-2 text-slate-500">
            <div className="flex justify-between">
              <span>Database Record ID:</span>
              <span className="font-mono text-slate-800 truncate max-w-[140px]">{quote.id}</span>
            </div>
            <div className="flex justify-between">
              <span>Last Updated:</span>
              <span className="text-slate-800">{formatDate(quote.updated_at)}</span>
            </div>
            <div className="flex justify-between">
              <span>Privacy Acknowledgement:</span>
              <span className="text-emerald-700 font-semibold">Accepted (v1.0)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
