import { NextResponse } from "next/server";
import { FormValidationSchema } from "@/lib/validation";
import { connectDB } from "@/lib/mongodb";
import Form from "@/models/Form";

/**
 * ✅ CREATE FORM
 */
export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const validatedData = FormValidationSchema.parse(body);

    const form = await Form.create(validatedData);

    return NextResponse.json({
      success: true,
      data: form,
    });
  } catch (error) {
    console.error("POST /forms error:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      { status: 500 },
    );
  }
}

/**
 * ✅ GET ALL FORMS
 */
export async function GET() {
  try {
    await connectDB();

    const forms = await Form.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: forms,
    });
  } catch (error) {
    console.error("GET /forms error:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      { status: 500 },
    );
  }
}
