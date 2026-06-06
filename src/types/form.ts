export interface FormField {
  id: string;

  // API submission key
  name?: string;

  label: string;

  type:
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

  // Static dropdown/radio options
  options?: string[];

  // Dynamic dropdown options API
  optionsApi?: string;

  defaultValue?: string;

  helpText?: string;

  // Text validation
  minLength?: number;
  maxLength?: number;

  // Number validation
  min?: number;
  max?: number;

  // Regex validation
  pattern?: string;

  // Multi-select dropdown
  multiple?: boolean;

  // Date validation
  minDate?: string;
  maxDate?: string;

  // File validation
  allowedFileTypes?: string[];
  maxFileSize?: number; // MB

  // Layout
  width?: "full" | "half" | "third";

  // Conditional field rendering
  showWhen?: {
    fieldId: string;
    value: string | number | boolean;
  };

  // Field ordering
  order?: number;
}

export interface FormSchema {
  _id: string;

  title: string;

  description?: string;

  fields: FormField[];
}
