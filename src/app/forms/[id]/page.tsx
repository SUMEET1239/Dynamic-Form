import DynamicForm from "@/components/form/DynamicForm";
import { getFormById } from "@/services/formServices";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // ✅ IMPORTANT FIX

  const form = await getFormById(id);

  if (!form) {
    return <div className="text-center text-red-500">Form Not Found</div>;
  }

  return (
    <div>
      <DynamicForm form={form} />
    </div>
  );
}
