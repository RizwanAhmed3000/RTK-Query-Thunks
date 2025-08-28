// api.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import type { Product } from "./types";

// Define API service
export const api = createApi({
  reducerPath: "api", // slice name in store
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }), // 👈 your backend base URL
  tagTypes: ["Products"], // used for cache invalidation
  endpoints: (builder) => ({
    // GET /products
    getProducts: builder.query<any[], void>({
      query: () => "products",
      providesTags: ["Products"], // cache tag
    }),

    // GET /products/:id
    getProductById: builder.query<any, number>({
      query: (id) => `products/${id}`,
      providesTags: ["Products"],
    }),

    // POST /products
    addProduct: builder.mutation<any, Partial<any>>({
      query: (body) => ({
        url: "products",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Products"], // refetch list after add
    }),
  }),
});

// Auto-generated hooks
export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useAddProductMutation,
} = api;
