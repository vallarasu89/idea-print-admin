const STORAGE_KEY = "idea_print_admin_mock_db_v1";
const SESSION_KEY = "idea_print_mock_session_v1";

const SEED_CATEGORIES = [
  {
    id: "cat-business-cards",
    name: "Business Cards",
    slug: "business-cards",
    short_description: "16pt & 18pt luxury card stocks, matte, gloss & foil finishes",
    description: "Make a lasting first impression with precision offset CMYK business cards.",
    is_active: true,
    display_order: 1,
  },
  {
    id: "cat-flyers-brochures",
    name: "Flyers & Brochures",
    slug: "flyers-brochures",
    short_description: "A4, A5, DL flyers and tri-fold brochures for high-impact campaigns",
    description: "Vibrant full-colour flyers and folded brochures printed on gloss or silk art paper.",
    is_active: true,
    display_order: 2,
  },
  {
    id: "cat-banners-posters",
    name: "Banners & Posters",
    slug: "banners-posters",
    short_description: "Pull-up banners, vinyl signage, and A0–A3 retail posters",
    description: "Large-format exhibition displays and indoor/outdoor posters.",
    is_active: true,
    display_order: 3,
  },
  {
    id: "cat-stickers-labels",
    name: "Stickers & Labels",
    slug: "stickers-labels",
    short_description: "Die-cut vinyl stickers, circle labels, and product packaging seals",
    description: "Weatherproof vinyl stickers and custom roll labels.",
    is_active: true,
    display_order: 4,
  },
  {
    id: "cat-packaging",
    name: "Packaging",
    slug: "packaging",
    short_description: "Custom mailer boxes, retail cartons, and branded sleeves",
    description: "Custom structural packaging and corrugated mailer boxes.",
    is_active: true,
    display_order: 5,
  },
  {
    id: "cat-promotional",
    name: "Promotional",
    slug: "promotional",
    short_description: "Branded corporate merch, tote bags, pens, and event giveaways",
    description: "Custom-branded promotional merchandise for conferences and gifting.",
    is_active: true,
    display_order: 6,
  },
  {
    id: "cat-letterheads",
    name: "Letterheads",
    slug: "letterheads",
    short_description: "100gsm & 120gsm laser-safe bond corporate stationery",
    description: "Crisp corporate letterheads and presentation folders.",
    is_active: true,
    display_order: 7,
  },
];

const SEED_SERVICES = [
  { id: "svc-matte-cards", category_id: "cat-business-cards", name: "16pt Matte Business Cards", slug: "16pt-matte-business-cards", short_description: "Silky matte aqueous finish on thick 350gsm FSC stock", status: "published", is_featured: true, minimum_quantity: 100, display_order: 1 },
  { id: "svc-gloss-cards", category_id: "cat-business-cards", name: "18pt High-Gloss Business Cards", slug: "18pt-high-gloss-business-cards", short_description: "Mirror-shine UV gloss coating with ultra-vivid colour pop", status: "published", is_featured: true, minimum_quantity: 100, display_order: 2 },
  { id: "svc-a5-flyers", category_id: "cat-flyers-brochures", name: "A5 Full Colour Flyers", slug: "a5-full-colour-flyers", short_description: "150gsm gloss or silk art paper for letterbox & event drops", status: "published", is_featured: true, minimum_quantity: 250, display_order: 3 },
  { id: "svc-trifold-brochures", category_id: "cat-flyers-brochures", name: "Tri-Fold Marketing Brochures", slug: "tri-fold-marketing-brochures", short_description: "Machine-creased A4 or DL brochures on 170gsm silk stock", status: "published", is_featured: false, minimum_quantity: 100, display_order: 4 },
  { id: "svc-pullup-banner", category_id: "cat-banners-posters", name: "Premium Pull-Up Banner Stand", slug: "premium-pull-up-banner-stand", short_description: "850 × 2000mm curl-free greyback media with padded carry bag", status: "published", is_featured: true, minimum_quantity: 1, display_order: 5 },
  { id: "svc-circle-stickers", category_id: "cat-stickers-labels", name: "Circle Stickers & Labels", slug: "circle-stickers-and-labels", short_description: "Waterproof kiss-cut vinyl stickers for jars, cups, and mailers", status: "published", is_featured: true, minimum_quantity: 50, display_order: 6 },
  { id: "svc-mailer-box", category_id: "cat-packaging", name: "Custom Corrugated Mailer Boxes", slug: "custom-corrugated-mailer-boxes", short_description: "E-flute custom printed shipping & retail subscription boxes", status: "published", is_featured: false, minimum_quantity: 50, display_order: 7 },
  { id: "svc-promo-pack", category_id: "cat-promotional", name: "Branded Event Merch Pack", slug: "branded-event-merch-pack", short_description: "Custom printed tote bags, lanyards, and conference stationery", status: "published", is_featured: false, minimum_quantity: 25, display_order: 8 },
  { id: "svc-letterhead", category_id: "cat-letterheads", name: "Corporate A4 Letterheads", slug: "corporate-a4-letterheads", short_description: "100gsm & 120gsm laser-guaranteed uncoated bond paper", status: "published", is_featured: false, minimum_quantity: 250, display_order: 9 },
];

const SEED_QUOTES = [
  {
    id: "q-1",
    reference_number: "IP-2026-6FHZB",
    customer_name: "Sarah Mitchell",
    customer_email: "sarah@studiomitchell.com.au",
    customer_phone: "+61 412 345 678",
    company_name: "Studio Mitchell Design",
    service_name_snapshot: "16pt Matte Business Cards",
    quantity: 500,
    width: 89,
    height: 51,
    measurement_unit: "mm",
    material_option: "16pt Matte Stock",
    printing_sides: "double_sided",
    colour_preference: "Full Colour CMYK",
    finishing_options: ["Matte Lamination", "Spot UV Varnish"],
    fulfilment_preference: "Standard Australia-Wide Delivery",
    additional_requirements: "Please verify 3mm bleed on both front and back PDF pages.",
    status: "new",
    admin_notes: "",
    attachments: [
      {
        id: "m-1",
        original_filename: "studio-mitchell-cards-press.pdf",
        detected_mime_type: "application/pdf",
        size_bytes: 2457600,
      },
    ],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "q-2",
    reference_number: "IP-2026-9K2MP",
    customer_name: "James Kowalski",
    customer_email: "james@kowalskicreative.com.au",
    customer_phone: "+61 423 987 654",
    company_name: "Kowalski Creative",
    service_name_snapshot: "A5 Full Colour Flyers",
    quantity: 1000,
    width: 148,
    height: 210,
    measurement_unit: "mm",
    material_option: "150gsm Silk Art",
    printing_sides: "double_sided",
    colour_preference: "Full Colour CMYK",
    finishing_options: ["Machine Folded"],
    fulfilment_preference: "Sydney Store Pickup",
    status: "under_review",
    admin_notes: "Preflight passed 300 DPI check. Sending soft proof shortly.",
    attachments: [],
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 43200000).toISOString(),
  },
];

const SEED_ENQUIRIES = [
  {
    id: "enq-1",
    name: "Rachel Pham",
    email: "rachel@phamgroup.com.au",
    phone: "+61 433 111 222",
    subject: "Custom gold foil menu covers",
    message: "Hi team, we need 200 restaurant menus with gold foil stamping on 350gsm velvet stock. Could you advise turnaround?",
    status: "new",
    admin_notes: "",
    created_at: new Date().toISOString(),
  },
];

const SEED_MEDIA = [
  {
    id: "m-1",
    storage_provider: "local",
    object_key: "studio-mitchell-cards-press.pdf",
    original_filename: "studio-mitchell-cards-press.pdf",
    detected_mime_type: "application/pdf",
    size_bytes: 2457600,
    created_at: new Date().toISOString(),
  },
];

const SEED_USERS = [
  {
    id: "usr-admin-1",
    name: "Idea Print Admin",
    email: "admin@ideaprint.com.au",
    role: "super_admin",
    is_active: true,
    last_login_at: new Date().toISOString(),
    created_at: "2026-10-01T00:00:00.000Z",
  },
];

const SEED_SETTINGS = {
  business_info: {
    business_name: "Idea Print Commercial Printing",
    business_email: "quotes@ideaprint.com.au",
    business_phone: "1300 000 892",
    business_address: "Level 4, 120 Design District, Sydney NSW 2000",
    working_hours: "Mon - Fri: 8:30 AM - 5:30 PM AEST",
    hero_headline: "Print That Makes Your Brand Unforgettable",
    hero_subtitle: "Premium commercial printing solutions for Australian businesses, agencies, and creative brands.",
  },
};

function loadDb() {
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
  }
  return {
    categories: SEED_CATEGORIES,
    services: SEED_SERVICES,
    quotes: SEED_QUOTES,
    enquiries: SEED_ENQUIRIES,
    media: SEED_MEDIA,
    users: SEED_USERS,
    settings: SEED_SETTINGS,
  };
}

function saveDb(db: any) {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch {
      // ignore
    }
  }
}

export async function handleMockAdminRequest(url: string, method = "GET", body?: any) {
  const [pathPart, queryPart] = url.split("?");
  const params = new URLSearchParams(queryPart || "");
  const db = loadDb();

  // Auth: Login
  if (pathPart === "/admin/auth/login" && method === "POST") {
    const email = (body?.email || "").toLowerCase();
    const password = body?.password || "";
    const user = db.users.find((u: any) => u.email.toLowerCase() === email);
    if (!user || password.length < 6) {
      return { error: { status: 401, data: { message: "Invalid email or password" } } };
    }
    const token = "mock-jwt-token-" + Date.now();
    if (typeof window !== "undefined") {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      localStorage.setItem("idea_print_token", token);
    }
    return {
      data: {
        success: true,
        message: "Logged in successfully (Demo Mode)",
        data: { user, token },
      },
    };
  }

  // Auth: Logout
  if (pathPart === "/admin/auth/logout" && method === "POST") {
    if (typeof window !== "undefined") {
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem("idea_print_token");
    }
    return { data: { success: true, message: "Logged out", data: null } };
  }

  // Auth: Me
  if (pathPart === "/admin/auth/me" && method === "GET") {
    const raw = typeof window !== "undefined" ? localStorage.getItem(SESSION_KEY) : null;
    if (!raw) {
      return { error: { status: 401, data: { message: "Unauthenticated" } } };
    }
    return { data: { success: true, message: "OK", data: { user: JSON.parse(raw) } } };
  }

  // Auth: Change Password
  if (pathPart === "/admin/auth/change-password" && method === "POST") {
    return { data: { success: true, message: "Password updated (Demo Mode)", data: null } };
  }

  // Dashboard Stats
  if (pathPart === "/admin/stats" && method === "GET") {
    const newQuotes = db.quotes.filter((q: any) => q.status === "new").length;
    const underReview = db.quotes.filter((q: any) => q.status === "under_review").length;
    const responded = db.quotes.filter((q: any) => q.status === "responded").length;
    const closed = db.quotes.filter((q: any) => q.status === "closed").length;
    const pendingEnquiries = db.enquiries.filter((e: any) => e.status === "new").length;

    return {
      data: {
        success: true,
        message: "OK",
        data: {
          totalQuotes: db.quotes.length,
          newQuotes,
          underReview,
          responded,
          closed,
          recentQuotes: db.quotes.slice(0, 5),
          totalServices: db.services.length,
          totalCategories: db.categories.length,
          pendingEnquiries,
          totalMedia: db.media.length,
          quotes: { total: db.quotes.length, new: newQuotes, underReview, responded, closed },
          services: { total: db.services.length },
          categories: { total: db.categories.length },
          enquiries: { total: db.enquiries.length, new: pendingEnquiries },
        },
      },
    };
  }

  // Categories
  if (pathPart === "/admin/categories" && method === "GET") {
    return { data: { success: true, message: "OK", data: db.categories } };
  }
  if (pathPart === "/admin/categories" && method === "POST") {
    const created = { id: `cat-${Date.now()}`, ...body };
    db.categories.push(created);
    saveDb(db);
    return { data: { success: true, message: "Category created", data: created } };
  }
  if (pathPart.startsWith("/admin/categories/") && method === "PATCH") {
    const id = pathPart.replace("/admin/categories/", "");
    db.categories = db.categories.map((c: any) => (c.id === id ? { ...c, ...body } : c));
    saveDb(db);
    return { data: { success: true, message: "Category updated", data: db.categories.find((c: any) => c.id === id) } };
  }
  if (pathPart.startsWith("/admin/categories/") && method === "DELETE") {
    const id = pathPart.replace("/admin/categories/", "");
    db.categories = db.categories.filter((c: any) => c.id !== id);
    saveDb(db);
    return { data: { success: true, message: "Category deleted", data: null } };
  }

  // Services
  if (pathPart === "/admin/services" && method === "GET") {
    let items = db.services.map((s: any) => ({
      ...s,
      category: db.categories.find((c: any) => c.id === s.category_id),
    }));
    const search = params.get("search")?.toLowerCase();
    const categoryId = params.get("categoryId");
    const status = params.get("status");
    if (search) items = items.filter((s: any) => s.name.toLowerCase().includes(search) || s.slug.toLowerCase().includes(search));
    if (categoryId) items = items.filter((s: any) => s.category_id === categoryId);
    if (status) items = items.filter((s: any) => s.status === status);
    const page = Math.max(1, Number(params.get("page") || 1));
    const limit = Math.max(1, Number(params.get("limit") || 20));
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    return {
      data: {
        success: true,
        message: "OK",
        data: items.slice((page - 1) * limit, page * limit),
        meta: { total, page, limit, totalPages },
      },
    };
  }
  if (pathPart === "/admin/services" && method === "POST") {
    const created = { id: `svc-${Date.now()}`, ...body };
    db.services.unshift(created);
    saveDb(db);
    return { data: { success: true, message: "Service created", data: created } };
  }
  if (pathPart.startsWith("/admin/services/") && method === "PATCH") {
    const id = pathPart.replace("/admin/services/", "");
    db.services = db.services.map((s: any) => (s.id === id ? { ...s, ...body } : s));
    saveDb(db);
    return { data: { success: true, message: "Service updated", data: db.services.find((s: any) => s.id === id) } };
  }
  if (pathPart.startsWith("/admin/services/") && method === "DELETE") {
    const id = pathPart.replace("/admin/services/", "");
    db.services = db.services.filter((s: any) => s.id !== id);
    saveDb(db);
    return { data: { success: true, message: "Service deleted", data: { deleted: true } } };
  }

  // Quote Requests
  if (pathPart === "/admin/quote-requests" && method === "GET") {
    let items = [...db.quotes];
    const search = params.get("search")?.toLowerCase();
    const status = params.get("status");
    if (status) items = items.filter((q: any) => q.status === status);
    if (search) {
      items = items.filter(
        (q: any) =>
          q.reference_number.toLowerCase().includes(search) ||
          q.customer_name.toLowerCase().includes(search) ||
          q.customer_email.toLowerCase().includes(search)
      );
    }
    const page = Math.max(1, Number(params.get("page") || 1));
    const limit = Math.max(1, Number(params.get("limit") || 20));
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    return {
      data: {
        success: true,
        message: "OK",
        data: items.slice((page - 1) * limit, page * limit),
        meta: { total, page, limit, totalPages },
      },
    };
  }
  if (pathPart.startsWith("/admin/quote-requests/") && method === "GET") {
    const id = pathPart.replace("/admin/quote-requests/", "");
    const quote = db.quotes.find((q: any) => q.id === id);
    if (!quote) return { error: { status: 404, data: { message: "Quote request not found" } } };
    return { data: { success: true, message: "OK", data: quote } };
  }
  if (pathPart.startsWith("/admin/quote-requests/") && method === "PATCH") {
    const id = pathPart.replace("/admin/quote-requests/", "");
    db.quotes = db.quotes.map((q: any) =>
      q.id === id ? { ...q, ...body, updated_at: new Date().toISOString() } : q
    );
    saveDb(db);
    return { data: { success: true, message: "Quote updated", data: db.quotes.find((q: any) => q.id === id) } };
  }

  // Contact Enquiries
  if (pathPart === "/admin/contact-enquiries" && method === "GET") {
    const status = params.get("status");
    const items = status ? db.enquiries.filter((e: any) => e.status === status) : db.enquiries;
    return { data: { success: true, message: "OK", data: items } };
  }
  if (pathPart.startsWith("/admin/contact-enquiries/") && method === "PATCH") {
    const id = pathPart.replace("/admin/contact-enquiries/", "");
    db.enquiries = db.enquiries.map((e: any) => (e.id === id ? { ...e, ...body } : e));
    saveDb(db);
    return { data: { success: true, message: "Enquiry updated", data: db.enquiries.find((e: any) => e.id === id) } };
  }

  // Media
  if (pathPart === "/admin/media" && method === "GET") {
    return { data: { success: true, message: "OK", data: db.media } };
  }
  if (pathPart.startsWith("/admin/media/") && method === "DELETE") {
    const id = pathPart.replace("/admin/media/", "");
    db.media = db.media.filter((m: any) => m.id !== id);
    saveDb(db);
    return { data: { success: true, message: "Media deleted", data: null } };
  }

  // Settings
  if (pathPart === "/admin/settings" && method === "GET") {
    return { data: { success: true, message: "OK", data: db.settings } };
  }
  if (pathPart === "/admin/settings" && method === "PATCH") {
    db.settings[body.key] = body.value;
    saveDb(db);
    return { data: { success: true, message: "Settings updated", data: db.settings } };
  }

  // Users
  if (pathPart === "/admin/users" && method === "GET") {
    return { data: { success: true, message: "OK", data: db.users } };
  }
  if (pathPart === "/admin/users" && method === "POST") {
    const created = {
      id: `usr-${Date.now()}`,
      name: body.name,
      email: body.email,
      role: body.role || "content_manager",
      is_active: true,
      last_login_at: null,
      created_at: new Date().toISOString(),
    };
    db.users.unshift(created);
    saveDb(db);
    return { data: { success: true, message: "User created", data: created } };
  }

  return { error: { status: 404, data: { message: `Mock admin route not found: ${pathPart}` } } };
}
