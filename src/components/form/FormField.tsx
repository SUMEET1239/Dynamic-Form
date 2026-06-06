import { FormField as FormFieldType } from "@/types/form";
import { UseFormRegister } from "react-hook-form";

type FormValues = {
  [key: string]: any;
};

interface FormFieldProps {
  field: FormFieldType;
  register: UseFormRegister<FormValues>;
}

const baseInputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-800 " +
  "focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black transition";

export default function FormField({ field, register }: FormFieldProps) {
  const validationRules: any = {};

  if (field.required) {
    validationRules.required = `${field.label} is required`;
  }

  if (field.minLength) {
    validationRules.minLength = {
      value: field.minLength,
      message: `Minimum ${field.minLength} characters required`,
    };
  }

  if (field.maxLength) {
    validationRules.maxLength = {
      value: field.maxLength,
      message: `Maximum ${field.maxLength} characters allowed`,
    };
  }

  if (field.min !== undefined) {
    validationRules.min = {
      value: field.min,
      message: `Minimum value is ${field.min}`,
    };
  }

  if (field.max !== undefined) {
    validationRules.max = {
      value: field.max,
      message: `Maximum value is ${field.max}`,
    };
  }

  if (field.pattern) {
    validationRules.pattern = {
      value: new RegExp(field.pattern),
      message: `Invalid ${field.label}`,
    };
  }

  switch (field.type) {
    case "text":
    case "email":
    case "number":
    case "password":
    case "date":
    case "time":
    case "url":
      return (
        <div className="space-y-1">
          <input
            {...register(field.id, validationRules)}
            type={field.type}
            placeholder={field.placeholder || field.label}
            defaultValue={field.defaultValue}
            className={baseInputClass}
          />

          {field.helpText && (
            <p className="text-xs text-gray-500">{field.helpText}</p>
          )}
        </div>
      );

    case "phone":
      return (
        <div className="space-y-1">
          <input
            {...register(field.id, validationRules)}
            type="tel"
            placeholder={field.placeholder || field.label}
            defaultValue={field.defaultValue}
            className={baseInputClass}
          />

          {field.helpText && (
            <p className="text-xs text-gray-500">{field.helpText}</p>
          )}
        </div>
      );

    case "textarea":
      return (
        <div className="space-y-1">
          <textarea
            {...register(field.id, validationRules)}
            placeholder={field.placeholder || field.label}
            defaultValue={field.defaultValue}
            className={`${baseInputClass} min-h-[120px] resize-none`}
          />

          {field.helpText && (
            <p className="text-xs text-gray-500">{field.helpText}</p>
          )}
        </div>
      );

    case "select":
      return (
        <div className="space-y-1">
          <select
            {...register(field.id, validationRules)}
            defaultValue={field.defaultValue || ""}
            multiple={field.multiple}
            className={baseInputClass}
          >
            {!field.multiple && <option value="">Select an option</option>}

            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          {field.helpText && (
            <p className="text-xs text-gray-500">{field.helpText}</p>
          )}
        </div>
      );

    case "radio":
      return (
        <div className="space-y-2">
          {field.options?.map((option) => (
            <label
              key={option}
              className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 cursor-pointer transition"
            >
              <input
                type="radio"
                value={option}
                {...register(field.id, validationRules)}
                defaultChecked={field.defaultValue === option}
                className="accent-black"
              />

              <span className="text-sm text-gray-700">{option}</span>
            </label>
          ))}

          {field.helpText && (
            <p className="text-xs text-gray-500">{field.helpText}</p>
          )}
        </div>
      );

    case "checkbox":
      return (
        <div className="space-y-2">
          {field.options?.map((option) => (
            <label key={option} className="flex items-center gap-3 p-2">
              <input type="checkbox" value={option} {...register(field.id)} />

              <span>{option}</span>
            </label>
          ))}

          {field.helpText && (
            <p className="text-xs text-gray-500">{field.helpText}</p>
          )}
        </div>
      );

    case "file":
      return (
        <div className="space-y-1">
          <input
            type="file"
            {...register(field.id, validationRules)}
            className="w-full text-sm text-gray-600
            file:mr-4 file:py-2 file:px-4
            file:rounded-lg file:border-0
            file:bg-black file:text-white
            hover:file:bg-gray-800 transition"
          />

          {field.helpText && (
            <p className="text-xs text-gray-500">{field.helpText}</p>
          )}
        </div>
      );

    default:
      return null;
  }
}
