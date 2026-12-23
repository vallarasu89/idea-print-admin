import { Link } from "react-router-dom";
import { useGetAdminStatsQuery } from "@/store/api/admin-api";
import { PageMeta } from "@/components/seo/PageMeta";
import {
  FileSpreadsheet,
  Printer,
  Layers,
  Mail,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Server,
  HardDrive,
  ShieldCheck,
  PlusCircle,
  Eye,
} from "lucide-react";

export default function AdminDashboardPage() {
  const { data: stats, isLoading } = useGetAdminStatsQuery();

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 rounded-lg w-1/4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-slate-200 rounded-2xl" />
          ))}
        </div>
        <div className="h-64 bg-slate-200 rounded-2xl" />
      </div>
    );
  }

  const quotesTotal = stats?.quotes?.total ?? stats?.totalQuotes ?? 0;
  const quotesNew = stats?.quotes?.new ?? stats?.newQuotes ?? 0;
  const quotesResponded = stats?.quotes?.responded ?? stats?.responded ?? 0;

  const servicesTotal = stats?.services?.total ?? stats?.totalServices ?? 0;
  const categoriesTotal = stats?.categories?.total ?? stats?.totalCategories ?? 0;
  const enquiriesTotal = stats?.enquiries?.total ?? stats?.pendingEnquiries ?? 0;
  const enquiriesNew = stats?.enquiries?.new ?? stats?.pendingEnquiries ?? 0;

  return (
    <div className="space-y-8">
      <PageMeta title="Dashboard | Idea Print Admin Console" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Commercial Print Operations
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time pipeline monitoring, customer quotation requests, and catalogue inventory.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition-colors"
          >
            <PlusCircle className="w-4 h-4 text-cyan-400" /> New Service
          </Link>
          <Link
            to="/quote-requests"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-xs shadow-blue-600/30 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4" /> Review Quotes ({quotesNew})
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs relative overflow-hidden group hover:border-blue-400 transition-colors">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quote Requests</p>
              <h3 className="text-3xl font-black text-slate-900 mt-2">{quotesTotal}</h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-amber-600 font-semibold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {quotesNew} Pending Action
            </span>
            <span className="text-slate-400 font-medium">{quotesResponded} Closed</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs relative overflow-hidden group hover:border-cyan-400 transition-colors">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Services Published</p>
              <h3 className="text-3xl font-black text-slate-900 mt-2">{servicesTotal}</h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <Printer className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% Active in Press
            </span>
            <Link to="/services" className="text-blue-600 font-medium hover:underline flex items-center gap-0.5">
              View <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs relative overflow-hidden group hover:border-pink-400 transition-colors">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Print Categories</p>
              <h3 className="text-3xl font-black text-slate-900 mt-2">{categoriesTotal}</h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Commercial Taxonomy</span>
            <Link to="/categories" className="text-blue-600 font-medium hover:underline flex items-center gap-0.5">
              Manage <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs relative overflow-hidden group hover:border-yellow-400 transition-colors">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Customer Inquiries</p>
              <h3 className="text-3xl font-black text-slate-900 mt-2">{enquiriesTotal}</h3>
            </div>
            <div className="w-11 h-11 rounded-xl bg-yellow-50 text-yellow-700 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-blue-600 font-semibold">{enquiriesNew} unread</span>
            <Link to="/contact-enquiries" className="text-blue-600 font-medium hover:underline flex items-center gap-0.5">
              Inbox <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recent Quotation Requests</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Inbound customer requests awaiting estimate calculation
              </p>
            </div>
            <Link to="/quote-requests" className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View All ({quotesTotal}) <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {stats?.recentQuotes && stats.recentQuotes.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 uppercase font-mono tracking-wider text-[11px] border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4">Ref Number</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Service Required</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stats.recentQuotes.map((q: any) => {
                    const statusColor =
                      q.status === "new"
                        ? "bg-amber-100 text-amber-800 border-amber-200"
                        : q.status === "under_review"
                        ? "bg-blue-100 text-blue-800 border-blue-200"
                        : q.status === "responded"
                        ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                        : "bg-slate-100 text-slate-800 border-slate-200";

                    return (
                      <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-blue-600">{q.reference_number}</td>
                        <td className="py-3 px-4">
                          <p className="font-semibold text-slate-900">{q.customer_name}</p>
                          <p className="text-[11px] text-slate-500 truncate max-w-[140px]">{q.customer_email}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-medium text-slate-800">{q.service_name_snapshot || "Custom Spec"}</p>
                          <p className="text-[11px] text-slate-500">Qty: {q.quantity || "TBD"}</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border capitalize ${statusColor}`}>
                            {q.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <Link
                            to={`/quote-requests/${q.id}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 font-semibold transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" /> Details
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 text-sm">
              <FileSpreadsheet className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              No quote requests received yet.
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Server className="w-4 h-4 text-blue-600" /> Infrastructure Architecture
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                <span className="text-slate-600 font-medium flex items-center gap-2">
                  <HardDrive className="w-3.5 h-3.5 text-slate-500" /> Database Engine
                </span>
                <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Sequelize / ORM
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                <span className="text-slate-600 font-medium flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-500" /> Artwork Storage
                </span>
                <span className="font-mono font-bold text-slate-700 bg-slate-200/80 px-2 py-0.5 rounded">
                  Isolated Private Root
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                <span className="text-slate-600 font-medium flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-500" /> Notifications
                </span>
                <span className="font-mono font-bold text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200">
                  Active (SMTP/Mock)
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100">
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Non-transactional architecture. All client interactions terminate at quotation preflight. No customer payments or live checkout processing enabled.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-5 text-white">
            <h3 className="text-sm font-bold mb-1">Prepress Workflow Quicklinks</h3>
            <p className="text-xs text-slate-400 mb-4">Direct access to operational management surfaces.</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link to="/quote-requests?status=new" className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 font-medium text-center block text-amber-300">
                Pending Quotes
              </Link>
              <Link to="/media" className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 font-medium text-center block text-slate-200">
                Artwork Assets
              </Link>
              <Link to="/services" className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 font-medium text-center block text-slate-200">
                Catalogue Items
              </Link>
              <Link to="/settings" className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 font-medium text-center block text-slate-200">
                Business Info
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
