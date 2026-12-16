import { NextResponse } from "next/server";
import { generateBlueprint } from "@/lib/recommendation/engine";
import {
  discoveryInputSchema,
  formatZodValidationError,
} from "@/lib/validation/blueprint";

export async function POST(request: Request) {
  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: "Malformed JSON request body.",
        fieldErrors: {},
        formErrors: ["Request body must be valid JSON."],
      },
      { status: 400 }
    );
  }

  const parsed = discoveryInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      formatZodValidationError(
        parsed.error,
        "Invalid discovery input. Please check the highlighted fields."
      ),
      { status: 400 }
    );
  }

  try {
    const blueprint = generateBlueprint(parsed.data);
    return NextResponse.json({ blueprint }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to generate blueprint right now.",
        fieldErrors: {},
        formErrors: ["An unexpected processing error occurred."],
      },
      { status: 500 }
    );
  }
}
