import mongoose, { Schema, model, models } from "mongoose";

const FieldSchema = new Schema(
  {
    id: { type: String, required: true },

    name: { type: String },

    label: { type: String, required: true },

    type: {
      type: String,
      required: true,
      enum: [
        "text",
        "email",
        "number",
        "password",
        "date",
        "time",
        "url",
        "phone",
        "textarea",
        "select",
        "radio",
        "checkbox",
        "file",
      ],
    },

    required: { type: Boolean, default: false },

    placeholder: { type: String, default: "" },

    helpText: { type: String, default: "" },

    defaultValue: { type: String, default: "" },

    // Static dropdown/radio options
    options: { type: [String], default: [] },

    // Dynamic dropdown API
    optionsApi: { type: String, default: "" },

    // Text validation
    minLength: { type: Number },

    maxLength: { type: Number },

    // Number validation
    min: { type: Number },

    max: { type: Number },

    // Regex validation
    pattern: { type: String },

    // Multi-select dropdown
    multiple: { type: Boolean, default: false },

    // Date validation
    minDate: { type: String },

    maxDate: { type: String },

    // File validation
    allowedFileTypes: { type: [String], default: [] },

    maxFileSize: { type: Number },

    // Layout
    width: {
      type: String,
      enum: ["full", "half", "third"],
      default: "full",
    },

    // Conditional fields
    showWhen: {
      fieldId: String,
      value: Schema.Types.Mixed,
    },

    // Ordering
    order: { type: Number, default: 0 },
  },
  { _id: false },
);

const FormSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    fields: {
      type: [FieldSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const Form = models.Form || model("Form", FormSchema);
export default Form;
