import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { isPreview, readLocal } from "../../../utils/preview";
import getBaseUrl from "../../../utils/baseURL";


const remoteQuery = fetchBaseQuery({ baseUrl: `${getBaseUrl()}/api/orders`, credentials: "include" });

const ordersApi = createApi({
    reducerPath: 'ordersApi',
    baseQuery: async (args, api, options) => {
        if (!isPreview) return remoteQuery(args, api, options);
        const orders = readLocal<Array<{ email: string }>>("bookstore.demoOrders", []);
        if (args.method === "POST") {
            const order = { ...args.body, _id: crypto.randomUUID(), createdAt: new Date().toISOString() };
            localStorage.setItem("bookstore.demoOrders", JSON.stringify([order, ...orders]));
            return { data: order };
        }
        return { data: orders.filter((order) => order.email === decodeURIComponent(args.url.slice("/email/".length))) };
    },
    tagTypes: ['Orders'],
    endpoints: (builder) => ({
        createOrder: (builder.mutation) ({
            query: (newOrder) => ({
                url: "/",
                method: "POST",
                body: newOrder,
                credentials: 'include',
            }),
            invalidatesTags: ['Orders']
        }),
        getOrderByEmail: (builder.query) ({
            query: (email) => ({
                url: `/email/${email}`
            }),
            providesTags: ['Orders']
        })
    })
})

export const {useCreateOrderMutation, useGetOrderByEmailQuery} = ordersApi;

export default ordersApi;