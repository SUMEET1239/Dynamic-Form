import { z } from "zod";

export const FieldSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  label: z.string(),
  type: z.enum([
    "text",
    "email",
    "number",
    "phone",
    "password",
    "textarea",
    "date",
    "time",
    "select",
    "radio",
    "checkbox",
    "file",
    "url",
  ]),
  required: z.boolean().optional(),
  placeholder: z.string().optional(),
  options: z.array(z.string()).optional(),
  defaultValue: z.string().optional(),
  helpText: z.string().optional(),
  minLength: z.number().optional(),
  maxLength: z.number().optional(),
});

export const FormValidationSchema = z.object({
  title: z.string().min(1, "Form title is required"),
  fields: z.array(FieldSchema),
});

export const ResponseValidationSchema = z.object({
  formId: z.string(),
  answers: z.record(z.string(), z.any()),
});
