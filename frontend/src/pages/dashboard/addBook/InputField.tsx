import type { FieldValues, Path, UseFormRegister } from "react-hook-form";

interface InputFieldProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  type?: string;
  register: UseFormRegister<T>;
  placeholder?: string;
}

const InputField = <T extends FieldValues>({
  label,
  name,
  type = "text",
  register,
  placeholder,
}: InputFieldProps<T>) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-semibold text-gray-700">
        {label}
      </label>
      {type === "textarea" ? <textarea id={name} className="store-field w-full" placeholder={placeholder} {...register(name, { required: true })} /> : <input
        id={name}
        type={type}
        step={type === "number" ? "0.01" : undefined}
        {...register(name, { required: true })}
        className=" p-2 border w-full rounded-md focus:outline-none focus:ring focus:border-blue-300"
        placeholder={placeholder}
      />}
    </div>
  );
};

export default InputField;
