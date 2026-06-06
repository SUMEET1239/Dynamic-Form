import Link from "next/link";
import { getForms } from "@/services/formServices";
import { FormSchema } from "@/types/form";
import toast from "react-hot-toast";

export default async function Home() {
  let forms: FormSchema[] = [];

  try {
    forms = await getForms();
  } catch (error) {
    toast.error("Failed to fetch forms:");
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-gray-900">
          Dynamic Form Builder
        </h1>

        {forms.length === 0 ? (
          <div className="text-center text-gray-500 mt-20">
            No forms found. Create one from Admin panel.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {forms.map((form) => (
              <div
                key={form._id}
                className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 hover:shadow-md transition"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {form.title}
                </h2>

                <p className="text-sm text-gray-500 mb-5">
                  {form.fields?.length || 0} fields • Dynamic form
                </p>

                <Link
                  href={`/forms/${form._id}`}
                  className="inline-block bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition"
                >
                  Open Form
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
