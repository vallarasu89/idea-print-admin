import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Calculator, Save, CheckCircle2 } from 'lucide-react';
import { adminRequest } from '../lib/api';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  productCount?: number;
}

interface Product {
  id: string;
  name: string;
  sku: string;
  categoryId: string;
  categoryName?: string;
  basePrice: number;
  minQuantity: number;
  images: string[];
  pricingRule?: {
    pricingMode: string;
    basePrice: number;
    pricePerSqFt: number;
    expressSurchargePct: number;
    rushSurchargePct: number;
    taxRatePct: number;
  };
}

const productSchema = z.object({
  name: z.string().min(2),
  sku: z.string().min(2),
  categoryId: z.string().min(1),
  shortDesc: z.string().min(4),
  description: z.string().min(4),
  basePrice: z.coerce.number().positive(),
  minQuantity: z.coerce.number().int().min(1),
});

export const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [open, setOpen] = useState(false);

  const { register, handleSubmit, reset } = useForm<z.infer<typeof productSchema>>({
    resolver: zodResolver(productSchema),
    defaultValues: { basePrice: 49, minQuantity: 1 },
  });

  const load = () => {
    void adminRequest<Product[]>('/products').then(setProducts).catch(() => {});
    void adminRequest<Category[]>('/categories').then(setCategories).catch(() => {});
  };
  useEffect(load, []);

  const onCreate = async (data: z.infer<typeof productSchema>) => {
    await adminRequest('/products', { method: 'POST', body: JSON.stringify(data) });
    reset();
    setOpen(false);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-slateink-900">Print Catalog</h1>
          <p className="text-xs text-slateink-500">
            All changes sync immediately to the customer storefront
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="px-4 py-2 bg-brand-600 text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 hover:bg-brand-700"
        >
          <Plus className="w-4 h-4" /> Add Print Product
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-slateink-500 border-b border-gray-200">
            <tr>
              <th className="px-5 py-3.5">Product</th>
              <th className="px-5 py-3.5">SKU</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Base Price</th>
              <th className="px-5 py-3.5">Min Qty</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50/70">
                <td className="px-5 py-3.5 flex items-center gap-3">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-10 h-10 rounded-lg object-cover border border-gray-200"
                  />
                  <span className="font-semibold text-slateink-900">{p.name}</span>
                </td>
                <td className="px-5 py-3.5 font-mono text-slateink-500">{p.sku}</td>
                <td className="px-5 py-3.5 text-slateink-700">{p.categoryName}</td>
                <td className="px-5 py-3.5 font-mono font-semibold">${p.basePrice.toFixed(2)}</td>
                <td className="px-5 py-3.5 font-mono">{p.minQuantity}</td>
                <td className="px-5 py-3.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmit(onCreate)}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl"
          >
            <h2 className="font-display font-bold text-lg text-slateink-900">
              Create Print Product
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <input {...register('name')} placeholder="Product Name" className="px-3 py-2 text-sm border rounded-xl" />
              <input {...register('sku')} placeholder="SKU" className="px-3 py-2 text-sm border rounded-xl" />
            </div>
            <select {...register('categoryId')} className="w-full px-3 py-2 text-sm border rounded-xl">
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <input {...register('shortDesc')} placeholder="Short description" className="w-full px-3 py-2 text-sm border rounded-xl" />
            <textarea {...register('description')} rows={3} placeholder="Technical description" className="w-full px-3 py-2 text-sm border rounded-xl" />
            <div className="grid grid-cols-2 gap-3">
              <input type="number" step="0.01" {...register('basePrice')} placeholder="Base Price" className="px-3 py-2 text-sm border rounded-xl" />
              <input type="number" {...register('minQuantity')} placeholder="Min Qty" className="px-3 py-2 text-sm border rounded-xl" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 text-xs font-semibold border rounded-xl">Cancel</button>
              <button type="submit" className="px-4 py-2 text-xs font-semibold bg-brand-600 text-white rounded-xl">Save Product</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  useEffect(() => {
    void adminRequest<Category[]>('/categories').then(setCategories).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-2xl text-slateink-900">
        Categories ({categories.length})
      </h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <div key={c.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex gap-4 p-4">
            <img src={c.imageUrl} alt={c.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
            <div className="min-w-0">
              <h3 className="font-display font-bold text-sm text-slateink-900 truncate">{c.name}</h3>
              <p className="text-xs text-slateink-500 mt-1 line-clamp-2">{c.description}</p>
              <span className="inline-block mt-2 text-[11px] font-mono bg-gray-100 px-2 py-0.5 rounded">
                /{c.slug}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PricingPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [basePrice, setBasePrice] = useState(12);
  const [pricePerSqFt, setPricePerSqFt] = useState(1.75);
  const [expressPct, setExpressPct] = useState(35);
  const [taxPct, setTaxPct] = useState(8.25);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    void adminRequest<Product[]>('/products').then((list) => {
      setProducts(list);
      if (list[0]) {
        setSelectedId(list[0].id);
        setBasePrice(list[0].pricingRule?.basePrice ?? list[0].basePrice);
        setPricePerSqFt(list[0].pricingRule?.pricePerSqFt ?? 1.75);
        setExpressPct(list[0].pricingRule?.expressSurchargePct ?? 35);
        setTaxPct(list[0].pricingRule?.taxRatePct ?? 8.25);
      }
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await adminRequest(`/products/${selectedId}/pricing`, {
      method: 'PUT',
      body: JSON.stringify({ basePrice, pricePerSqFt, expressSurchargePct: expressPct, taxRatePct: taxPct }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const sample3x6 = (basePrice + 18 * pricePerSqFt).toFixed(2);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display font-bold text-2xl text-slateink-900">
          Dynamic Pricing Engine
        </h1>
        <p className="text-xs text-slateink-500">
          Configure server-side base rates, per-sq.ft rates, express surcharges, and tax rules
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white border border-gray-200 rounded-2xl p-6 space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slateink-700 mb-1.5">Select Product</label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-xl"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
            ))}
          </select>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slateink-700 mb-1">Base Price ($)</label>
            <input type="number" step="0.01" value={basePrice} onChange={(e) => setBasePrice(Number(e.target.value))} className="w-full px-3.5 py-2 text-sm border rounded-xl font-mono" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateink-700 mb-1">Per Sq.Ft Rate ($)</label>
            <input type="number" step="0.01" value={pricePerSqFt} onChange={(e) => setPricePerSqFt(Number(e.target.value))} className="w-full px-3.5 py-2 text-sm border rounded-xl font-mono" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateink-700 mb-1">Express Turnaround Surcharge (%)</label>
            <input type="number" step="1" value={expressPct} onChange={(e) => setExpressPct(Number(e.target.value))} className="w-full px-3.5 py-2 text-sm border rounded-xl font-mono" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateink-700 mb-1">Tax Rate (%)</label>
            <input type="number" step="0.01" value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))} className="w-full px-3.5 py-2 text-sm border rounded-xl font-mono" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs">
            <Calculator className="w-4 h-4 text-blue-400" />
            <span>Live Preview (3ft × 6ft / 18 sq.ft base):</span>
          </div>
          <span className="font-mono font-bold text-lg">${sample3x6}</span>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="px-5 py-2.5 bg-brand-600 text-white text-xs font-semibold rounded-xl inline-flex items-center gap-2 hover:bg-brand-700">
            <Save className="w-4 h-4" /> Save Pricing Rule
          </button>
          {saved && (
            <span className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Synced to Storefront Calculator
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
