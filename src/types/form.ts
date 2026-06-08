export interface FormField {
  id: string;

  // API submission key
  name: string;

  label: string;

  matchField?: string;

  type:
    | ""
    | "text"
    | "email"
    | "number"
    | "phone"
    | "password"
    | "textarea"
    | "date"
    | "time"
    | "select"
    | "radio"
    | "checkbox"
    | "file"
    | "url";

  required?: boolean;

  placeholder?: string;

  // =========================
  // OPTIONS CONFIG
  // =========================

  // Static | API
  optionSource?: "static" | "api";

  // Static options
  options?: string[];

  // Dynamic options API
  optionsApi?: string;

  // API response mapping
  optionLabelKey?: string;
  optionValueKey?: string;

  // Multiple selection
  multiple?: boolean;

  // =========================
  // DEFAULTS & HELPERS
  // =========================

  defaultValue?: string;

  helpText?: string;

  // =========================
  // TEXT VALIDATION
  // =========================

  minLength?: number;

  maxLength?: number;

  pattern?: string;

  // =========================
  // NUMBER VALIDATION
  // =========================

  min?: number;

  max?: number;

  // =========================
  // DATE VALIDATION
  // =========================

  minDate?: string;

  maxDate?: string;

  // =========================
  // FILE VALIDATION
  // =========================

  allowedFileTypes?: string[];

  maxFileSize?: number; // MB

  // =========================
  // LAYOUT
  // =========================

  width?: "full" | "half" | "third";

  // =========================
  // CONDITIONAL FIELDS
  // =========================

  showWhen?: {
    fieldId: string;
    value: string | number | boolean;
  };

  // =========================
  // FIELD ORDERING
  // =========================

  order?: number;
}

export interface FormSchema {
  _id: string;

  title: string;

  description?: string;

  fields: FormField[];
}
