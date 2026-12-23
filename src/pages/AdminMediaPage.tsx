import { useState } from "react";
import {
  useGetAdminMediaQuery,
  useDeleteMediaMutation,
} from "@/store/api/admin-api";
import {
  Image as ImageIcon,
  Download,
  Trash2,
  FileText,
  ShieldCheck,
  HardDrive,
  Search,
  Loader2,
} from "lucide-react";
import { formatDate, formatBytes } from "@/utils";

export default function AdminMediaPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data, isLoading, isFetching, refetch } = useGetAdminMediaQuery();
  const [deleteMedia, { isLoading: isDeleting }] = useDeleteMediaMutation();

  const mediaList = (data as any[]) || [];

  const handleDelete = async (id: string, filename: string) => {
    if (
      confirm(
        `Are you sure you want to permanently delete media asset "${filename}"? This will unlink it from any requests.`
      )
    ) {
      try {
        await deleteMedia(id).unwrap();
        refetch();
      } catch (err: any) {
        alert(err?.data?.message || "Failed to delete media asset.");
      }
    }
  };

  const filteredMedia = mediaList.filter(
    (m: any) =>
      m.original_filename?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.detected_mime_type?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-purple-600" /> Private Media & Artwork Vault
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Authorised access to customer artwork submissions, prepress assets, and catalogue media.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-cyan-400 text-xs font-mono border border-slate-800">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Private Storage Active
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <HardDrive className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-bold text-slate-200">Zero Public Access Directory Policy</p>
            <p className="text-slate-400 mt-0.5 leading-relaxed">
              Customer files uploaded for quotation review are stored in isolated storage outside the web root. Files can only be downloaded via authenticated, single-use administrative streaming endpoints.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
        <input
          type="text"
          placeholder="Filter media files by filename or MIME type..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
        />
        {searchTerm && (
          <button onClick={() => setSearchTerm("")} className="text-xs text-slate-400 hover:text-slate-600 px-2">
            Clear
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {isLoading || isFetching ? (
          <div className="p-12 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
            <p className="text-xs text-slate-500">Scanning media storage registry...</p>
          </div>
        ) : filteredMedia.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase font-mono tracking-wider text-[11px] border-b border-slate-100">
                <tr>
                  <th className="py-3 px-4">Filename</th>
                  <th className="py-3 px-4">Storage Provider</th>
                  <th className="py-3 px-4">File Type</th>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">Uploaded</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMedia.map((m: any) => (
                  <tr key={m.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="font-bold text-slate-900 truncate max-w-xs">{m.original_filename}</p>
                          <p className="text-[10px] font-mono text-slate-400 truncate max-w-xs">Key: {m.object_key}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 text-slate-700 font-semibold uppercase">
                        {m.storage_provider}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-600 text-[11px]">{m.detected_mime_type}</td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-slate-700">{formatBytes(m.size_bytes)}</td>
                    <td className="py-3.5 px-4 text-slate-500 text-[11px] whitespace-nowrap">{formatDate(m.created_at)}</td>
                    <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                      <a
                        href={`/api/v1/admin/media/${m.id}/download`}
                        download
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-700 font-semibold transition-colors"
                      >
                        <Download className="w-3 h-3" /> Download
                      </a>
                      <button
                        onClick={() => handleDelete(m.id, m.original_filename)}
                        disabled={isDeleting}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-semibold transition-colors border border-red-200/50"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-slate-500 text-xs">
            <ImageIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            No media assets found matching the query.
          </div>
        )}
      </div>
    </div>
  );
}
