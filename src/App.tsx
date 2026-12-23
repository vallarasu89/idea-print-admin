import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AdminShell } from './components/AdminShell';
import { DashboardPage } from './pages/DashboardPage';
import { CategoriesPage, PricingPage, ProductsPage } from './pages/CatalogAndPricingPages';
import {
  ArtworkPage,
  CmsPage,
  GenericModulePage,
  OrdersPage,
  PaymentsPage,
} from './pages/OperationsPages';

export function App() {
  return (
    <BrowserRouter>
      <AdminShell>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/artwork" element={<ArtworkPage />} />
          <Route path="/payments" element={<PaymentsPage />} />
          <Route path="/cms" element={<CmsPage />} />
          <Route path="/attributes" element={<GenericModulePage title="Product Attributes" subtitle="Manage substrates, dimensions & finishing options" />} />
          <Route path="/production" element={<GenericModulePage title="Production Queue" subtitle="Press assignment, printing, quality check & dispatch" />} />
          <Route path="/shipping" element={<GenericModulePage title="Shipping" subtitle="Freight carriers, zones & tracking numbers" />} />
          <Route path="/customers" element={<GenericModulePage title="Customers" subtitle="Customer profiles, saved addresses & order history" />} />
          <Route path="/coupons" element={<GenericModulePage title="Coupons & Offers" subtitle="Percentage and fixed commercial print discounts" />} />
          <Route path="/reviews" element={<GenericModulePage title="Reviews" subtitle="Moderate verified customer print reviews" />} />
          <Route path="/reports" element={<GenericModulePage title="Reports & Analytics" subtitle="Sales, revenue, production & payment exports" />} />
          <Route path="/staff" element={<GenericModulePage title="Staff & Roles" subtitle="Granular RBAC across 9 enterprise roles" />} />
          <Route path="/notifications" element={<GenericModulePage title="Notifications" subtitle="Email & SMS order lifecycle alerts" />} />
          <Route path="/audit" element={<GenericModulePage title="Audit Logs" subtitle="Immutable trail of admin & pricing changes" />} />
          <Route path="/settings" element={<GenericModulePage title="Settings" subtitle="Company profile, tax & verified payment settings" />} />
        </Routes>
      </AdminShell>
    </BrowserRouter>
  );
}

export default App;
