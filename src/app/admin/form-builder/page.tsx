"use client";

import { useEffect, useState } from "react";
import DynamicForm from "@/components/form/DynamicForm";
import { FormField } from "@/types/form";
import toast from "react-hot-toast";

interface Field {
  id: string;
  name: string;
  label: string;
  type: FormField["type"];
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

export default function FormBuilderPage() {
  const [fields, setFields] = useState<Field[]>([]);
  const [formTitle, setFormTitle] = useState("My Dynamic Form");

  const [fieldName, setFieldName] = useState("");
  const [placeholder, setPlaceholder] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  const [label, setLabel] = useState("");
  const [type, setType] = useState<Field["type"]>("text");
  const [required, setRequired] = useState(false);
  const [options, setOptions] = useState("");

  const resetForm = () => {
    setFieldName("");
    setLabel("");
    setPlaceholder("");
    setType("text");
    setRequired(false);
    setOptions("");
    setEditingId(null);
  };

  const addField = () => {
    if (!label.trim() || !fieldName.trim()) return;

    const fieldData: Field = {
      id: editingId || crypto.randomUUID(),
      name: fieldName,
      label,
      type,
      required,
      placeholder,
      options:
        type === "select" || type === "radio" || type === "checkbox"
          ? options
              .split(",")
              .map((o) => o.trim())
              .filter(Boolean)
          : [],
    };

    if (editingId) {
      setFields((prev) =>
        prev.map((f) => (f.id === editingId ? fieldData : f)),
      );
    } else {
      setFields((prev) => [...prev, fieldData]);
    }

    resetForm();
  };

  const editField = (field: Field) => {
    setEditingId(field.id);
    setFieldName(field.name);
    setLabel(field.label);
    setPlaceholder(field.placeholder || "");
    setType(field.type);
    setRequired(field.required || false);
    setOptions(field.options?.join(", ") || "");
  };
  const deleteField = (id: string) => {
    setFields((prev) => prev.filter((field) => field.id !== id));
  };

  const saveForm = async () => {
    const payload = {
      title: formTitle,
      fields,
    };

    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      toast.success("Form Saved");
    } catch (error) {
      toast.error("Something Went Wrong..");
    }
  };

  useEffect(() => {
    const savedForm = localStorage.getItem("dynamic-form");

    if (savedForm) {
      const parsed = JSON.parse(savedForm);

      setFormTitle(parsed.title);
      setFields(parsed.fields);
    }
  }, []);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Builder Panel */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl text-black font-bold mb-4">
            Dynamic Form Builder
          </h2>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Form Title"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              className="w-full border p-2 rounded text-black"
            />

            <input
              type="text"
              placeholder="Field Name (e.g. fullName)"
              value={fieldName}
              onChange={(e) => setFieldName(e.target.value)}
              className="w-full border p-2 rounded text-black"
            />
            <input
              type="text"
              placeholder="Field Label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full text-black border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Placeholder"
              value={placeholder}
              onChange={(e) => setPlaceholder(e.target.value)}
              className="w-full border p-2 rounded text-black"
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value as Field["type"])}
              className="w-full border text-black p-2 rounded"
            >
              <option value="text">Text</option>
              <option value="email">Email</option>
              <option value="number">Number</option>
              <option value="phone">Phone</option>
              <option value="password">Password</option>
              <option value="textarea">Textarea</option>
              <option value="date">Date</option>
              <option value="time">Time</option>
              <option value="select">Select</option>
              <option value="radio">Radio</option>
              <option value="checkbox">Checkbox</option>
              <option value="file">File</option>
              <option value="url">URL</option>
            </select>

            {(type === "select" || type === "radio" || type === "checkbox") && (
              <input
                type="text"
                placeholder="India, USA, UK"
                value={options}
                onChange={(e) => setOptions(e.target.value)}
                className="w-full border p-2 rounded"
              />
            )}

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={required}
                onChange={(e) => setRequired(e.target.checked)}
              />
              Required
            </label>

            <button
              onClick={addField}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Add Field
            </button>
            <button
              onClick={saveForm}
              className="bg-green-600 text-white px-4 py-2 rounded ml-2"
            >
              Save Form
            </button>
          </div>

          {/* Added Fields */}
          <div className="mt-8">
            <h3 className="font-semibold mb-3">Added Fields</h3>

            {fields.map((field) => (
              <div
                key={field.id}
                className="flex justify-between items-center border p-3 rounded mb-2"
              >
                <div>
                  <p className="font-medium">{field.label}</p>
                  <p className="text-sm text-gray-500">{field.type}</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => editField(field)}
                    className="text-blue-500"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteField(field.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Preview */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl text-black font-bold mb-4">{formTitle}</h2>

          <DynamicForm
            form={{
              _id: "preview-form",
              title: formTitle,
              fields,
            }}
          />
        </div>
      </div>
    </div>
  );
}
