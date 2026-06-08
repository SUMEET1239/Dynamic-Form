"use client";

import { useEffect, useState } from "react";
import DynamicForm from "@/components/form/DynamicForm";
import { FormField } from "@/types/form";
import toast from "react-hot-toast";

type Field = FormField;

export default function FormBuilderPage() {
  const [optionInput, setOptionInput] = useState("");
  const [optionList, setOptionList] = useState<string[]>([]);
  const [optionSource, setOptionSource] = useState<"static" | "api">("static");
  const [optionsApi, setOptionsApi] = useState("");
  const [fields, setFields] = useState<Field[]>([]);
  const [formTitle, setFormTitle] = useState("My Dynamic Form");

  const [fieldName, setFieldName] = useState("");
  const [placeholder, setPlaceholder] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  const [label, setLabel] = useState("");
  const [type, setType] = useState<Field["type"]>("text");
  const [required, setRequired] = useState(false);
  const [options, setOptions] = useState("");
  const [minLength, setMinLength] = useState("");
  const [maxLength, setMaxLength] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const resetForm = () => {
    setFieldName("");
    setLabel("");
    setPlaceholder("");
    setType("text");
    setRequired(false);
    setOptions("");
    setEditingId(null);
    setOptionSource("static");
    setOptionsApi("");
    setOptionInput("");
    setOptionList([]);
    setMinLength("");
    setMaxLength("");

    setMin("");
    setMax("");
  };

  const addField = () => {
    if (!label.trim() || !fieldName.trim()) return;

    const fieldData: FormField = {
      id: editingId || crypto.randomUUID(),
      name: fieldName,
      minLength: minLength ? Number(minLength) : undefined,
      maxLength: maxLength ? Number(maxLength) : undefined,

      min: min ? Number(min) : undefined,
      max: max ? Number(max) : undefined,
      label,
      type,
      required,
      placeholder,

      optionSource,

      optionsApi,

      options:
        type === "select" || type === "radio" || type === "checkbox"
          ? optionList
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
    setFieldName(field.name || "");
    setLabel(field.label);
    setPlaceholder(field.placeholder || "");
    setType(field.type);
    setRequired(field.required || false);
    setOptions(field.options?.join(", ") || "");
    setOptionSource(field.optionSource || "static");
    setOptionsApi(field.optionsApi || "");
    setOptionList(field.options || []);
    setMinLength(field.minLength?.toString() || "");
    setMaxLength(field.maxLength?.toString() || "");
    setMin(field.min?.toString() || "");
    setMax(field.max?.toString() || "");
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

  const fetchOptions = async () => {
    const res = await fetch(optionsApi);
    const data = await res.json();

    const formatted = data.map((item: any) => item.name);
    setOptionList(formatted);
  };

  useEffect(() => {
    const fetchOptions = async () => {
      if (optionSource !== "api" || !optionsApi) return;

      try {
        const res = await fetch(optionsApi);
        const data = await res.json();

        console.log("API DATA:", data); // 👈 IMPORTANT

        const formatted = data.map((item: any) => item.name);

        console.log("FORMATTED:", formatted); // 👈 IMPORTANT

        setOptionList(formatted);
      } catch (err) {
        console.log("API ERROR:", err);
      }
    };

    fetchOptions();
  }, [optionsApi, optionSource]);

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

            {["text", "email", "phone", "password", "textarea"].includes(
              type,
            ) && (
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min Length"
                  value={minLength}
                  onChange={(e) => setMinLength(e.target.value)}
                  className="border p-2 rounded text-black"
                />

                <input
                  type="number"
                  placeholder="Max Length"
                  value={maxLength}
                  onChange={(e) => setMaxLength(e.target.value)}
                  className="border p-2 rounded text-black"
                />
              </div>
            )}

            {type === "number" && (
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min Value"
                  value={min}
                  onChange={(e) => setMin(e.target.value)}
                  className="border p-2 rounded text-black"
                />

                <input
                  type="number"
                  placeholder="Max Value"
                  value={max}
                  onChange={(e) => setMax(e.target.value)}
                  className="border p-2 rounded text-black"
                />
              </div>
            )}

            {(type === "radio" || type === "checkbox") && (
              <input
                type="text"
                placeholder="India, USA, UK"
                value={options}
                onChange={(e) => setOptions(e.target.value)}
                className="w-full border p-2 rounded text-black"
              />
            )}

            {/* 👇 ADD THIS HERE */}
            {type === "select" && (
              <div className="flex gap-4 items-center">
                <label className="text-black font-medium">
                  Options Source:
                </label>

                <select
                  value={optionSource}
                  onChange={(e) =>
                    setOptionSource(e.target.value as "static" | "api")
                  }
                  className="border p-2 rounded text-black"
                >
                  <option value="static">Static</option>
                  <option value="api">API</option>
                </select>
              </div>
            )}

            {type === "select" && optionSource === "static" && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={optionInput}
                    onChange={(e) => setOptionInput(e.target.value)}
                    placeholder="Enter option"
                    className="flex-1 border p-2 rounded text-black"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      if (!optionInput.trim()) return;

                      setOptionList((prev) => [...prev, optionInput.trim()]);
                      setOptionInput("");
                    }}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                  >
                    Add
                  </button>
                </div>

                {/* Preview Options */}
                <div className="flex flex-wrap gap-2">
                  {optionList.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded"
                    >
                      <span className="text-black">{item}</span>

                      <button
                        type="button"
                        onClick={() =>
                          setOptionList((prev) =>
                            prev.filter((_, i) => i !== index),
                          )
                        }
                        className="text-red-500"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {type === "select" && optionSource === "api" && (
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="https://api.example.com/options"
                  value={optionsApi}
                  onChange={(e) => setOptionsApi(e.target.value)}
                  className="w-full border p-2 rounded text-black"
                />
                <button
                  type="button"
                  onClick={fetchOptions}
                  className="bg-blue-500 text-white px-3 py-2 rounded"
                >
                  Load Options
                </button>
              </div>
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
