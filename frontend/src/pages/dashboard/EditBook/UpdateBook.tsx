import { useEffect, useState } from "react";
import InputField from "../addBook/InputField";
import SelectField from "../addBook/SelectField";
import { useForm } from "react-hook-form";
import { useParams } from "react-router";
import { useFetchBookByIdQuery, useUpdateBookMutation } from "../../../redux/features/books/booksApi";
import Loading from "../../../components/Loading";
import Swal from "sweetalert2";
import { coverTypes, readCover } from "../../../utils/readCover";

const UpdateBook = () => {
  const { id } = useParams();
  const {
    data: bookData,
    isLoading,
    isError,
  } = useFetchBookByIdQuery(id);

  const [updateBook] = useUpdateBookMutation();
  const [cover, setCover] = useState<File | null>(null);
  const [formError, setFormError] = useState("");
  const { register, handleSubmit, setValue, formState: { isSubmitting } } = useForm<UpdateBookFormData>();
  useEffect(() => {
    if (bookData) {
      setValue("title", bookData.title);
      setValue("description", bookData.description);
      setValue("category", bookData?.category);
      setValue("trending", bookData.trending);
      setValue("oldPrice", bookData.oldPrice);
      setValue("newPrice", bookData.newPrice);
    }
  }, [bookData, setValue]);

  interface UpdateBookFormData {
    title: string;
    description: string;
    category: string;
    trending: boolean;
    oldPrice: string | number;
    newPrice: string | number;
  }

  interface UpdateBookPayload {
    title: string;
    description: string;
    category: string;
    trending: boolean;
    oldPrice: number;
    newPrice: number;
  }

  const onSubmit = async (data: UpdateBookFormData) => {
    if (!id) return;
    setFormError("");
    const updateBookData: UpdateBookPayload = {
      title: data.title,
      description: data.description,
      category: data.category,
      trending: data.trending,
      oldPrice: Number(data.oldPrice),
      newPrice: Number(data.newPrice),
    };
    try {
      const coverImage = cover ? await readCover(cover) : undefined;
      await updateBook({ ...updateBookData, id, coverImage }).unwrap();
      Swal.fire({
        title: "Book Updated",
        text: "Your book is updated successfully!",
        icon: "success",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, It's Okay!",
      });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Failed to update book.");
    }
  };
  if (isLoading) return <Loading />;
  if (isError) return <div>Error fetching book data</div>;
  return (
    <div className="max-w-lg mx-auto md:p-6 p-3 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Update Book</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField
          label="Title"
          name="title"
          placeholder="Enter book title"
          register={register}
        />

        <InputField
          label="Description"
          name="description"
          placeholder="Enter book description"
          type="textarea"
          register={register}
        />

        <SelectField
          label="Category"
          name="category"
          options={[
            { value: "", label: "Choose A Category" },
            { value: "business", label: "Business" },
            { value: "technology", label: "Technology" },
            { value: "fiction", label: "Fiction" },
            { value: "horror", label: "Horror" },
            { value: "adventure", label: "Adventure" },
          ]}
          register={register}
        />
        <div className="mb-4">
          <label className="inline-flex items-center">
            <input
              type="checkbox"
              {...register("trending")}
              className="rounded text-blue-600 focus:ring focus:ring-offset-2 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm font-semibold text-gray-700">
              Trending
            </span>
          </label>
        </div>

        <InputField
          label="Old Price"
          name="oldPrice"
          type="number"
          placeholder="Old Price"
          register={register}
        />

        <InputField
          label="New Price"
          name="newPrice"
          type="number"
          placeholder="New Price"
          register={register}
        />

        <label className="mb-4 block">
          Replace cover (optional)
          <input type="file" accept={coverTypes} className="block w-full"
            onChange={(event) => setCover(event.target.files?.[0] ?? null)} />
        </label>
        {formError && <p role="alert" className="text-red-500">{formError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 bg-blue-500 text-white font-bold rounded-md"
        >
          Update Book
        </button>
      </form>
    </div>
  );
};

export default UpdateBook;
