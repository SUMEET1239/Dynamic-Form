import axios from "axios";
import { FormSchema } from "@/types/form";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

/**
 * Get all forms
 */
export const getForms = async (): Promise<FormSchema[]> => {
  const res = await axios.get(`${API_URL}/forms`);
  return res.data.data; // ✅ ONLY THIS
};

/**
 * Get single form by ID
 */
export const getFormById = async (id: string) => {
  if (!id) throw new Error("Form ID is required");

  const res = await axios.get(`${API_URL}/forms/${id}`);

  if (!res.data?.success) {
    throw new Error(res.data?.message || "Failed to fetch form");
  }

  return res.data.data;
};
/**
 * Create form
 */
export const createForm = async (form: FormSchema) => {
  const res = await axios.post(`${API_URL}/forms`, form);
  return res.data?.data;
};

/**
 * Update form
 */
export const updateForm = async (id: string, form: Partial<FormSchema>) => {
  if (!id) throw new Error("Form ID is required");

  const res = await axios.put(`${API_URL}/forms/${id}`, form);

  if (!res.data?.success) {
    throw new Error(res.data?.message || "Update failed");
  }

  return res.data.data;
};

/**
 * Delete form
 */
export const deleteForm = async (id: string) => {
  if (!id) throw new Error("Form ID is required");

  const res = await axios.delete(`${API_URL}/forms/${id}`);

  if (!res.data?.success) {
    throw new Error(res.data?.message || "Delete failed");
  }
};
