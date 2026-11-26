import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import getBaseUrl from '../../../utils/baseURL'
import { isPreview, readLocal } from '../../../utils/preview'

const  baseQuery = fetchBaseQuery({
    baseUrl: `${getBaseUrl()}/api/books`,
    credentials: 'include',
    prepareHeaders: (Headers) => {
        const token =  localStorage.getItem('token');
        if(token) {
            Headers.set('Authorization', `Bearer ${token}`);
        }
        return Headers;
    }
})

const booksApi = createApi({
    reducerPath: 'booksApi',
    baseQuery: async (args, api, options) => {
        if (!isPreview) return baseQuery(args, api, options);
        const saved = readLocal<Array<{ _id: string | number }> | null>('bookstore.demoCatalog', null);
        const result = saved ? { data: saved } :
            await fetchBaseQuery({ baseUrl: import.meta.env.BASE_URL })('books.json', api, options);
        if (result.error) return result;
        let books = result.data as Array<{ _id: string | number }>;
        if (typeof args !== 'string') {
            const id = args.url.split('/').at(-1);
            if (args.method === 'POST') books = [{ ...args.body, _id: crypto.randomUUID() }, ...books];
            if (args.method === 'PUT') books = books.map((book) => String(book._id) === id ? { ...book, ...args.body } : book);
            if (args.method === 'DELETE') books = books.filter((book) => String(book._id) !== id);
            localStorage.setItem('bookstore.demoCatalog', JSON.stringify(books));
            return { data: books };
        }
        if (args === '/') return { data: books };
        const book = books.find((item) => String(item._id) === args.slice(1));
        return book ? { data: book } : { error: { status: 404, data: 'Book not found' } };
    },
    tagTypes: ['Books'],
    endpoints: (builder) =>({
        fetchAllBooks: builder.query({
            query: () => "/",
            providesTags: ["Books"]
        }),
        fetchBookById: builder.query({
            query: (id) => `/${id}`,
            providesTags: (_result, _error, id) => [{ type: "Books", id }],
        }),
        addBook: builder.mutation({
            query: (newBook) => ({
                url: `/create-book`,
                method: "POST",
                body: newBook
            }),
            invalidatesTags: ["Books"]
        }),
        updateBook: builder.mutation({
            query: ({id, ...rest}) => ({
                url: `/edit/${id}`,
                method: "PUT",
                body: rest,
                headers: {
                    'Content-Type': 'application/json'
                }
            }),
            invalidatesTags: ["Books"]
        }),
        deleteBook: builder.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: "DELETE"
            }),
            invalidatesTags: ["Books"]
        })
    })
})

export const {useFetchAllBooksQuery, useFetchBookByIdQuery, useAddBookMutation, useUpdateBookMutation, useDeleteBookMutation} = booksApi;
export default booksApi;