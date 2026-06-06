import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { ResponseValidationSchema } from "@/lib/validation";
import ResponseModel from "@/models/Response";
export async function GET() {
  try {
    await connectDB();
    const responses = await ResponseModel.find();
    return NextResponse.json(responses);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch responses" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const formatted = {
      formId: body.formId,
      answers: Object.entries(body.answers).map(([key, value]) => ({
        fieldId: key,
        value,
      })),
    };

    const response = await ResponseModel.create(formatted);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error("ERROR:", error);

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
