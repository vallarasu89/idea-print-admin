import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { AdminLayout } from "@/layouts/AdminLayout";

const AdminLoginPage = lazy(() => import("@/pages/AdminLoginPage"));
const AdminDashboardPage = lazy(() => import("@/pages/AdminDashboardPage"));
const AdminQuoteRequestsPage = lazy(() => import("@/pages/AdminQuoteRequestsPage"));
const AdminQuoteRequestDetailPage = lazy(() => import("@/pages/AdminQuoteRequestDetailPage"));
const AdminServicesPage = lazy(() => import("@/pages/AdminServicesPage"));
const AdminCategoriesPage = lazy(() => import("@/pages/AdminCategoriesPage"));
const AdminContactEnquiriesPage = lazy(() => import("@/pages/AdminContactEnquiriesPage"));
const AdminMediaPage = lazy(() => import("@/pages/AdminMediaPage"));
const AdminSettingsPage = lazy(() => import("@/pages/AdminSettingsPage"));
const AdminUsersPage = lazy(() => import("@/pages/AdminUsersPage"));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
      <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-2" />
      <p className="text-xs text-slate-500 font-mono">Loading...</p>
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<AdminLayout />}>
            <Route path="/" element={<AdminDashboardPage />} />
            <Route path="/login" element={<AdminLoginPage />} />
            <Route path="/quote-requests" element={<AdminQuoteRequestsPage />} />
            <Route path="/quote-requests/:id" element={<AdminQuoteRequestDetailPage />} />
            <Route path="/services" element={<AdminServicesPage />} />
            <Route path="/categories" element={<AdminCategoriesPage />} />
            <Route path="/contact-enquiries" element={<AdminContactEnquiriesPage />} />
            <Route path="/media" element={<AdminMediaPage />} />
            <Route path="/settings" element={<AdminSettingsPage />} />
            <Route path="/users" element={<AdminUsersPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
