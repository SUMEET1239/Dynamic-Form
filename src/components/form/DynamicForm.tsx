"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import FormField from "./FormField";
import { FormSchema } from "@/types/form";
import toast from "react-hot-toast";

type FormValues = {
  [key: string]: string;
};

interface DynamicFormProps {
  form: FormSchema;
}

export default function DynamicForm({ form }: DynamicFormProps) {
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    try {
      await fetch("/api/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formId: form._id,
          answers: data,
        }),
      });

      setSubmittedData(data);
      reset();

      toast.success("Response Submitted");
    } catch (error) {
      toast.error("Submit error:");
    }
  };

  return (
    <div className="flex justify-center">
      {/* FORM CARD */}
      <div className="w-full max-w-2xl mt-20 bg-white shadow-md rounded-2xl p-6 md:p-10 border border-gray-100">
        {/* HEADER */}
        <div className="mb-8 border-b pb-5">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            {form.title}
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Fill all required fields carefully before submitting
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {form.fields?.map((field) => (
            <div
              key={field.id}
              className="flex flex-col gap-2 p-3 rounded-xl hover:bg-gray-50 transition"
            >
              <label className="text-sm font-semibold text-gray-800">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>

              <FormField field={field} register={register} />

              {/* ERROR */}
              {errors[field.id] && (
                <p className="text-red-500 text-xs mt-1">
                  {String(errors[field.id]?.message)}
                </p>
              )}
            </div>
          ))}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-900 transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Submitting..." : "Submit Form"}
          </button>
        </form>
      </div>
    </div>
  );
}
