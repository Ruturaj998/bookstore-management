import { coverHelp, coverTypes, readCover } from "../../../utils/readCover";
import { useState } from "react";
import InputField from "./InputField";
import SelectField from "./SelectField";
import { useForm } from "react-hook-form";

interface FormData {
  title: string;
  description: string;
  category: string;
  trending: boolean;
  oldPrice: number;
  newPrice: number;
}
import { useAddBookMutation } from "../../../redux/features/books/booksApi";
import Swal from "sweetalert2";

const AddBook = () => {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<FormData>();
  const [addBook] = useAddBookMutation();
  const [cover, setCover] = useState<File | null>(null);
  const [fileKey, setFileKey] = useState(0);
  const [coverError, setCoverError] = useState("");
  const onSubmit = async (data: FormData) => {
    if (!cover) {
      setCoverError(coverHelp);
      return;
    }
    try {
      const coverImage = await readCover(cover);
      await addBook({ ...data, coverImage }).unwrap();
      Swal.fire({
        title: "Book added",
        text: "Your book is uploaded successfully!",
        icon: "success",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, It's Okay!",
      });
      reset();
      setCover(null);
      setFileKey((key) => key + 1);
    } catch (error) {
      setCoverError(error instanceof Error ? error.message : "Failed to add book. Please try again.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const accepted = !file || (coverTypes.split(",").includes(file.type) && file.size > 0 && file.size <= 262144);
    setCover(accepted ? file ?? null : null);
    setCoverError(accepted ? "" : coverHelp);
  };
  return (
    <div className="max-w-lg   mx-auto md:p-6 p-3 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Book</h2>

      {}
      <form onSubmit={handleSubmit(onSubmit)} className="">
        {}
        <InputField
          label="Title"
          name="title"
          placeholder="Enter book title"
          register={register}
        />

        {}
        <InputField
          label="Description"
          name="description"
          placeholder="Enter book description"
          type="textarea"
          register={register}
        />

        {}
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

        {}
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

        {}
        <InputField
          label="Old Price"
          name="oldPrice"
          type="number"
          placeholder="Old Price"
          register={register}
        />

        {}
        <InputField
          label="New Price"
          name="newPrice"
          type="number"
          placeholder="New Price"
          register={register}
        />

        {}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Cover Image
          </label>
          <input
            type="file"
            accept={coverTypes}
            key={fileKey}
            onChange={handleFileChange}
            className="mb-2 w-full"
          />
          {cover && <p className="text-sm text-gray-500">Selected: {cover.name}</p>}
          {coverError && <p role="alert" className="text-sm text-red-500">{coverError}</p>}
        </div>

        {}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 bg-green-500 text-white font-bold rounded-md"
        >
          {isSubmitting ? (
            <span className="">Adding.. </span>
          ) : (
            <span>Add Book</span>
          )}
        </button>
      </form>
    </div>
  );
};

export default AddBook;
