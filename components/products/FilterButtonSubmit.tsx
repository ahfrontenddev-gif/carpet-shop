"use client"
import { useFormStatus } from "react-dom";

const FilterButtonSubmit = () => {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className=" rounded-3xl bg-(--primary) w-full text-(--color-cream) py-0.5"
    >
      {pending ? "در حال ارسال..." : "اعمال فیلتر"}
    </button>
  );
};

export default FilterButtonSubmit;
