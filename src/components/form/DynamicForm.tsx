"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import FormField from "./FormField";
import { FormSchema } from "@/types/form";
import toast from "react-hot-toast";

type FormValues = {
  [key: string]: any;
};
interface DynamicFormProps {
  form: FormSchema;
}

export default function DynamicForm({ form }: DynamicFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    mode: "onChange",
    defaultValues: {},
  });

  console.log(errors);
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

      reset();

      toast.success("Response Submitted");
    } catch (error) {
      toast.error((error as Error)?.message || "Submit failed");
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
          {form.fields?.map((field) => {
            const fieldError = (errors as any)?.[field.name];

            return (
              <div
                key={field.id}
                className="flex flex-col gap-2 p-3 rounded-xl hover:bg-gray-50 transition"
              >
                <label className="text-sm font-semibold text-gray-800">
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>
                {fieldError?.message && (
                  <p className="text-sm text-red-500 mt-1">
                    {fieldError.message}
                  </p>
                )}

                <FormField
                  field={field}
                  register={register}
                  watch={watch}
                  errors={errors}
                  getValues={getValues}
                />
              </div>
            );
          })}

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
