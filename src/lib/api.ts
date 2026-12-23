export function getAdminToken(): string | null {
  return localStorage.getItem('idea_print_admin_token');
}

const ADMIN_CATEGORIES = [
  { id: 'cat-promotional', name: 'Promotional Materials', slug: 'promotional-products', description: 'Branded corporate giveaways and folders.', imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80' },
  { id: 'cat-banners', name: 'Banners', slug: 'banners-large-format', description: '13oz & 18oz custom vinyl banners.', imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80' },
  { id: 'cat-standee', name: 'Standee', slug: 'trade-show-displays', description: 'Retractable roll-up standees & booths.', imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80' },
  { id: 'cat-signage', name: 'Signage', slug: 'sign-boards', description: 'Rigid PVC & commercial signs.', imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80' },
  { id: 'cat-business-cards', name: 'Business Cards', slug: 'business-cards', description: '16pt & 32pt luxury cardstock.', imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80' },
];

const DEFAULT_PRODUCTS = [
  {
    id: 'prod-custom-vinyl-banner',
    name: 'Custom Commercial Vinyl Banner',
    sku: 'IP-BNR-001',
    categoryId: 'cat-banners',
    categoryName: 'Banners',
    basePrice: 24.0,
    minQuantity: 1,
    images: ['https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80'],
    pricingRule: { pricingMode: 'AREA_AND_BASE', basePrice: 12, pricePerSqFt: 1.75, expressSurchargePct: 35, rushSurchargePct: 60, taxRatePct: 8.25 },
  },
  {
    id: 'prod-executive-business-cards',
    name: 'Executive Business Cards',
    sku: 'IP-BC-002',
    categoryId: 'cat-business-cards',
    categoryName: 'Business Cards',
    basePrice: 39.0,
    minQuantity: 100,
    images: ['https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80'],
    pricingRule: { pricingMode: 'FIXED', basePrice: 0.39, pricePerSqFt: 0, expressSurchargePct: 30, rushSurchargePct: 55, taxRatePct: 8.25 },
  },
  {
    id: 'prod-truck-banner-magnetic',
    name: 'Commercial Truck Banner & Magnetic Signs',
    sku: 'IP-TRK-009',
    categoryId: 'cat-banners',
    categoryName: 'Vehicle & Truck Wraps',
    basePrice: 125.0,
    minQuantity: 1,
    images: ['https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=80'],
    pricingRule: { pricingMode: 'AREA_AND_BASE', basePrice: 35, pricePerSqFt: 4.5, expressSurchargePct: 35, rushSurchargePct: 60, taxRatePct: 8.25 },
  },
];

const DEFAULT_ORDERS = [
  {
    id: 'ord-1001',
    orderNumber: 'IP-2026-1042',
    customerName: 'Daniel Mercer',
    customerEmail: 'customer@ideaprint.com',
    status: 'PRINTING',
    paymentStatus: 'VERIFIED',
    paymentProvider: 'IMAGELED_VERIFIED_PLACEHOLDER',
    transactionRef: 'TXN-REF-90421',
    grandTotal: 246.59,
    createdAt: '2026-12-20T09:15:00Z',
  },
  {
    id: 'ord-1002',
    orderNumber: 'IP-2026-1043',
    customerName: 'Elena Rostova',
    customerEmail: 'elena@vanguardarch.com',
    status: 'ARTWORK_REVIEW',
    paymentStatus: 'PENDING',
    paymentProvider: 'IMAGELED_VERIFIED_PLACEHOLDER',
    transactionRef: 'TXN-REF-90422',
    grandTotal: 470.99,
    createdAt: '2026-12-22T16:40:00Z',
  },
];

const DEFAULT_ARTWORKS = [
  { id: 'art-1', fileName: 'grand-opening-banner-v2.pdf', customerName: 'Daniel Mercer', orderNumber: 'IP-2026-1042', status: 'APPROVED', adminNotes: 'CMYK verified.' },
  { id: 'art-2', fileName: 'site-wayfinding-boards.pdf', customerName: 'Elena Rostova', orderNumber: 'IP-2026-1043', status: 'PENDING_REVIEW', adminNotes: '' },
];

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export async function adminRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body ? JSON.parse(options.body as string) : {};

  if (path === '/auth/login' && method === 'POST') {
    return {
      accessToken: 'local-admin-token',
      user: {
        id: 'user-admin-1',
        email: body.email || 'admin@ideaprint.com',
        firstName: 'Victoria',
        lastName: 'Sterling',
        userType: 'STAFF',
        roleName: 'Super Admin',
      },
    } as unknown as T;
  }

  if (path === '/categories') return ADMIN_CATEGORIES as unknown as T;

  if (path === '/products' && method === 'GET') {
    return loadLS('idea_print_admin_products', DEFAULT_PRODUCTS) as unknown as T;
  }

  if (path === '/products' && method === 'POST') {
    const list = loadLS('idea_print_admin_products', DEFAULT_PRODUCTS);
    const created = {
      id: `prod-${Date.now()}`,
      ...body,
      categoryName: ADMIN_CATEGORIES.find((c) => c.id === body.categoryId)?.name || 'Custom',
      images: ['https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=900&q=80'],
    };
    const next = [created, ...list];
    localStorage.setItem('idea_print_admin_products', JSON.stringify(next));
    return created as unknown as T;
  }

  if (path.endsWith('/pricing') && method === 'PUT') {
    return body as unknown as T;
  }

  if (path === '/orders' && method === 'GET') {
    return loadLS('idea_print_admin_orders', DEFAULT_ORDERS) as unknown as T;
  }

  if (path.startsWith('/orders/') && path.endsWith('/status') && method === 'PATCH') {
    const id = path.split('/')[2];
    const list = loadLS('idea_print_admin_orders', DEFAULT_ORDERS);
    const next = list.map((o) => (o.id === id ? { ...o, status: body.status } : o));
    localStorage.setItem('idea_print_admin_orders', JSON.stringify(next));
    return next.find((o) => o.id === id) as unknown as T;
  }

  if (path === '/artworks' && method === 'GET') {
    return loadLS('idea_print_admin_artworks', DEFAULT_ARTWORKS) as unknown as T;
  }

  if (path.startsWith('/artworks/') && path.endsWith('/status') && method === 'PATCH') {
    const id = path.split('/')[2];
    const list = loadLS('idea_print_admin_artworks', DEFAULT_ARTWORKS);
    const next = list.map((a) =>
      a.id === id ? { ...a, status: body.status, adminNotes: body.adminNotes } : a,
    );
    localStorage.setItem('idea_print_admin_artworks', JSON.stringify(next));
    return next.find((a) => a.id === id) as unknown as T;
  }

  if (path === '/cms') {
    if (method === 'PUT') {
      localStorage.setItem('idea_print_admin_hero_headline', body.hero?.headline || '');
    }
    return {
      hero: {
        headline:
          localStorage.getItem('idea_print_admin_hero_headline') ||
          'Bring Your Ideas to Life with Premium Printing.',
      },
    } as unknown as T;
  }

  if (path === '/admin/dashboard') {
    const orders = loadLS('idea_print_admin_orders', DEFAULT_ORDERS);
    const artworks = loadLS('idea_print_admin_artworks', DEFAULT_ARTWORKS);
    return {
      kpis: {
        totalRevenue: orders.reduce((s, o) => s + o.grandTotal, 0),
        totalOrders: orders.length,
        pendingOrders: orders.filter((o) => o.status.includes('PENDING') || o.status === 'ARTWORK_REVIEW').length,
        processingOrders: orders.filter((o) => o.status === 'PRINTING').length,
        completedOrders: orders.filter((o) => o.status === 'DELIVERED').length,
        cancelledOrders: 0,
        totalCustomers: 184,
        outstandingPayments: orders
          .filter((o) => o.paymentStatus === 'PENDING')
          .reduce((s, o) => s + o.grandTotal, 0),
      },
      recentOrders: orders,
      pendingArtworks: artworks.filter((a) => a.status === 'PENDING_REVIEW'),
    } as unknown as T;
  }

  return {} as T;
}
