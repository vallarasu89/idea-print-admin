import { createApi, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { apiClient } from "@/services/api";

interface AxiosBaseQueryArgs {
  url: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  params?: Record<string, unknown>;
}

const axiosBaseQuery: BaseQueryFn<string | AxiosBaseQueryArgs, unknown, unknown> = async (
  args
) => {
  try {
    const reqConfig =
      typeof args === "string"
        ? { url: args, method: "GET" as const }
        : {
            url: args.url,
            method: args.method || "GET",
            data: args.body,
            params: args.params,
          };

    const result = await apiClient.request({
      url: reqConfig.url,
      method: reqConfig.method,
      data: reqConfig.data,
      params: reqConfig.params,
    });

    return { data: result.data };
  } catch (err: any) {
    return {
      error: {
        status: err?.status || 500,
        data: err?.data || { message: err?.message || "Request failed" },
      },
    };
  }
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: axiosBaseQuery,
  tagTypes: [
    "Category",
    "Service",
    "QuoteRequest",
    "ContactEnquiry",
    "Media",
    "Testimonial",
    "Setting",
    "Content",
    "Auth",
    "AdminStats",
    "AdminUser",
  ],
  endpoints: () => ({}),
});
