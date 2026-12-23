import { baseApi } from "./base-api";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, any>;
  errors?: any;
}

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    adminLogin: builder.mutation<any, { email: string; password: string }>({
      query: (credentials) => ({
        url: "/admin/auth/login",
        method: "POST",
        body: credentials,
      }),
      transformResponse: (res: ApiResponse<any>) => {
        if (res.data?.token && typeof window !== "undefined") {
          localStorage.setItem("idea_print_token", res.data.token);
        }
        return res;
      },
      invalidatesTags: ["Auth", "AdminStats"],
    }),

    adminLogout: builder.mutation<void, void>({
      query: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("idea_print_token");
        }
        return {
          url: "/admin/auth/logout",
          method: "POST",
        };
      },
      invalidatesTags: ["Auth"],
    }),

    getAdminMe: builder.query<any, void>({
      query: () => "/admin/auth/me",
      transformResponse: (res: ApiResponse<any>) => res.data?.user,
      providesTags: ["Auth"],
    }),

    changePassword: builder.mutation<any, { currentPassword: string; newPassword: string }>({
      query: (body) => ({
        url: "/admin/auth/change-password",
        method: "POST",
        body,
      }),
    }),

    getAdminStats: builder.query<any, void>({
      query: () => "/admin/stats",
      transformResponse: (res: ApiResponse<any>) => res.data,
      providesTags: ["AdminStats"],
    }),

    getAdminCategories: builder.query<any[], void>({
      query: () => "/admin/categories",
      transformResponse: (res: ApiResponse<any[]>) => res.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Category" as const, id })),
              { type: "Category", id: "ADMIN_LIST" },
            ]
          : [{ type: "Category", id: "ADMIN_LIST" }],
    }),

    createCategory: builder.mutation<any, any>({
      query: (body) => ({
        url: "/admin/categories",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Category", id: "ADMIN_LIST" }, "AdminStats"],
    }),

    updateCategory: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/admin/categories/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Category", id },
        { type: "Category", id: "ADMIN_LIST" },
      ],
    }),

    deleteCategory: builder.mutation<any, string>({
      query: (id) => ({
        url: `/admin/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Category", id: "ADMIN_LIST" }, "AdminStats"],
    }),

    getAdminServices: builder.query<
      { items: any[]; total: number; page: number; limit: number; totalPages: number },
      { categoryId?: string; search?: string; status?: string; page?: number; limit?: number } | void
    >({
      query: (params) => {
        const qp = new URLSearchParams();
        if (params) {
          if (params.categoryId) qp.set("categoryId", params.categoryId);
          if (params.search) qp.set("search", params.search);
          if (params.status) qp.set("status", params.status);
          if (params.page) qp.set("page", String(params.page));
          if (params.limit) qp.set("limit", String(params.limit));
        }
        const qs = qp.toString();
        return `/admin/services${qs ? `?${qs}` : ""}`;
      },
      transformResponse: (res: ApiResponse<any[]>) => ({
        items: res.data,
        total: res.meta?.total || 0,
        page: res.meta?.page || 1,
        limit: res.meta?.limit || 20,
        totalPages: res.meta?.totalPages || 1,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: "Service" as const, id })),
              { type: "Service", id: "ADMIN_LIST" },
            ]
          : [{ type: "Service", id: "ADMIN_LIST" }],
    }),

    getAdminServiceById: builder.query<any, string>({
      query: (id) => `/admin/services/${id}`,
      transformResponse: (res: ApiResponse<any>) => res.data,
      providesTags: (_result, _error, id) => [{ type: "Service", id }],
    }),

    createService: builder.mutation<any, any>({
      query: (body) => ({
        url: "/admin/services",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Service", id: "ADMIN_LIST" }, "AdminStats"],
    }),

    updateService: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/admin/services/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Service", id },
        { type: "Service", id: "ADMIN_LIST" },
      ],
    }),

    deleteService: builder.mutation<any, string>({
      query: (id) => ({
        url: `/admin/services/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Service", id: "ADMIN_LIST" }, "AdminStats"],
    }),

    getAdminQuotes: builder.query<
      { items: any[]; total: number; page: number; limit: number; totalPages: number },
      { status?: string; search?: string; serviceId?: string; page?: number; limit?: number } | void
    >({
      query: (params) => {
        const qp = new URLSearchParams();
        if (params) {
          if (params.status) qp.set("status", params.status);
          if (params.search) qp.set("search", params.search);
          if (params.serviceId) qp.set("serviceId", params.serviceId);
          if (params.page) qp.set("page", String(params.page));
          if (params.limit) qp.set("limit", String(params.limit));
        }
        const qs = qp.toString();
        return `/admin/quote-requests${qs ? `?${qs}` : ""}`;
      },
      transformResponse: (res: ApiResponse<any[]>) => ({
        items: res.data,
        total: res.meta?.total || 0,
        page: res.meta?.page || 1,
        limit: res.meta?.limit || 20,
        totalPages: res.meta?.totalPages || 1,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: "QuoteRequest" as const, id })),
              { type: "QuoteRequest", id: "ADMIN_LIST" },
            ]
          : [{ type: "QuoteRequest", id: "ADMIN_LIST" }],
    }),

    getAdminQuoteById: builder.query<any, string>({
      query: (id) => `/admin/quote-requests/${id}`,
      transformResponse: (res: ApiResponse<any>) => res.data,
      providesTags: (_result, _error, id) => [{ type: "QuoteRequest", id }],
    }),

    updateQuoteStatus: builder.mutation<
      any,
      { id: string; status: string; admin_notes?: string; assigned_admin_id?: string }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/quote-requests/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "QuoteRequest", id },
        { type: "QuoteRequest", id: "ADMIN_LIST" },
        "AdminStats",
      ],
    }),

    getAdminEnquiries: builder.query<any[], string | void>({
      query: (status) => `/admin/contact-enquiries${status ? `?status=${status}` : ""}`,
      transformResponse: (res: ApiResponse<any[]>) => res.data,
      providesTags: [{ type: "ContactEnquiry", id: "ADMIN_LIST" }],
    }),

    updateEnquiryStatus: builder.mutation<
      any,
      { id: string; status: string; admin_notes?: string }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/contact-enquiries/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [{ type: "ContactEnquiry", id: "ADMIN_LIST" }, "AdminStats"],
    }),

    getAdminMedia: builder.query<any[], void>({
      query: () => "/admin/media",
      transformResponse: (res: ApiResponse<any[]>) => res.data,
      providesTags: [{ type: "Media", id: "ADMIN_LIST" }],
    }),

    deleteMedia: builder.mutation<any, string>({
      query: (id) => ({
        url: `/admin/media/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Media", id: "ADMIN_LIST" }, "AdminStats"],
    }),

    getAdminSettings: builder.query<any, void>({
      query: () => "/admin/settings",
      transformResponse: (res: ApiResponse<any>) => res.data,
      providesTags: ["Setting"],
    }),

    updateSetting: builder.mutation<any, { key: string; value: any }>({
      query: (body) => ({
        url: "/admin/settings",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Setting"],
    }),

    getAdminUsers: builder.query<any[], void>({
      query: () => "/admin/users",
      transformResponse: (res: ApiResponse<any[]>) => res.data,
      providesTags: ["AdminUser"],
    }),

    createAdminUser: builder.mutation<any, any>({
      query: (body) => ({
        url: "/admin/users",
        method: "POST",
        body,
      }),
      invalidatesTags: ["AdminUser"],
    }),
  }),
});

export const {
  useAdminLoginMutation,
  useAdminLogoutMutation,
  useGetAdminMeQuery,
  useChangePasswordMutation,
  useGetAdminStatsQuery,
  useGetAdminCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetAdminServicesQuery,
  useGetAdminServiceByIdQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useGetAdminQuotesQuery,
  useGetAdminQuoteByIdQuery,
  useUpdateQuoteStatusMutation,
  useGetAdminEnquiriesQuery,
  useUpdateEnquiryStatusMutation,
  useGetAdminMediaQuery,
  useDeleteMediaMutation,
  useGetAdminSettingsQuery,
  useUpdateSettingMutation,
  useGetAdminUsersQuery,
  useCreateAdminUserMutation,
} = adminApi;

export const useGetAdminQuoteRequestsQuery = useGetAdminQuotesQuery;
export const useGetAdminQuoteRequestByIdQuery = useGetAdminQuoteByIdQuery;
export const useUpdateQuoteRequestStatusMutation = useUpdateQuoteStatusMutation;
export const useGetAdminContactEnquiriesQuery = useGetAdminEnquiriesQuery;
export const useUpdateContactEnquiryMutation = useUpdateEnquiryStatusMutation;
export const useUpdateAdminSettingsMutation = useUpdateSettingMutation;
