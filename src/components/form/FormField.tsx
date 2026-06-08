import { FormField as FormFieldType } from "@/types/form";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  UseFormRegister,
  UseFormWatch,
  FieldErrors,
  UseFormGetValues,
} from "react-hook-form";

interface FormFieldProps {
  field: FormFieldType;
  register: UseFormRegister<FormValues>;
  watch: UseFormWatch<FormValues>;
  getValues: UseFormGetValues<FormValues>;
  errors: FieldErrors<FormValues>;
}
type FormValues = {
  [key: string]: any;
};

const baseInputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-800 " +
  "focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black transition";

export default function FormField({
  field,
  register,
  watch,
  errors,
  getValues,
}: FormFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const validationRules: any = {};

  if (field.required) {
    validationRules.required = `${field.label} is required`;
  }

  if (field.minLength || field.maxLength) {
    validationRules.validate = (value: string) => {
      if (!value) return true;

      if (
        field.minLength &&
        field.maxLength &&
        (value.length < field.minLength || value.length > field.maxLength)
      ) {
        return `${field.label} must be between ${field.minLength} and ${field.maxLength} characters`;
      }

      if (field.minLength && value.length < field.minLength) {
        return `${field.label} must contain at least ${field.minLength} characters`;
      }

      if (field.maxLength && value.length > field.maxLength) {
        return `${field.label} cannot exceed ${field.maxLength} characters`;
      }

      return true;
    };
  }

  if (field.type === "number") {
    validationRules.validate = (value: number) => {
      if (value === undefined || value === null) return true;

      if (
        field.min !== undefined &&
        field.max !== undefined &&
        (value < field.min || value > field.max)
      ) {
        return `${field.label} must be between ${field.min} and ${field.max}`;
      }

      if (field.min !== undefined && value < field.min) {
        return `${field.label} must be at least ${field.min}`;
      }

      if (field.max !== undefined && value > field.max) {
        return `${field.label} cannot exceed ${field.max}`;
      }

      return true;
    };
  }
  if (field.pattern) {
    validationRules.pattern = {
      value: new RegExp(field.pattern),
      message: `Invalid ${field.label}`,
    };
  } else if (field.type === "email") {
    validationRules.pattern = {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Please enter a valid email address",
    };
  }
  if (field.type === "password") {
    validationRules.pattern = {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
      message:
        "Password must contain uppercase, lowercase, number and special character",
    };
  }

  validationRules.validate = (value: any) => {
    if (field.name === "confirmPassword") {
      return value === getValues("password") || "Passwords do not match";
    }

    return true;
  };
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
          {field.type === "password" ? (
            <div className="relative">
              <input
                {...register(field.name, {
                  ...validationRules,
                })}
                type={showPassword ? "text" : "password"}
                placeholder={field.placeholder || field.label}
                defaultValue={field.defaultValue}
                className={baseInputClass + " pr-10"}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          ) : (
            <input
              {...register(field.name, {
                ...validationRules,
                ...(field.type === "number" ? { valueAsNumber: true } : {}),
              })}
              type={field.type}
              placeholder={field.placeholder || field.label}
              defaultValue={field.defaultValue}
              className={baseInputClass}
            />
          )}

          {field.helpText && (
            <p className="text-xs text-gray-500">{field.helpText}</p>
          )}
        </div>
      );

    case "phone":
      return (
        <div className="space-y-1">
          <input
            {...register(field.name, validationRules)}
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
            {...register(field.name, validationRules)}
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
            {...register(field.name, validationRules)}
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
                {...register(field.name, validationRules)}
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
              <input type="checkbox" value={option} {...register(field.name)} />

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
            {...register(field.name, validationRules)}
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
