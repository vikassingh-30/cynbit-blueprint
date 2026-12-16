import { NextResponse } from "next/server";
import { generateBlueprint } from "@/lib/recommendation/engine";
import {
  discoveryInputSchema,
  formatZodValidationError,
} from "@/lib/validation/blueprint";
import { readBoundedJsonBody } from "@/lib/validation/http";

export async function POST(request: Request) {
  const bodyResult = await readBoundedJsonBody(request);
  if (!bodyResult.ok) {
    return bodyResult.response;
  }

  const parsed = discoveryInputSchema.safeParse(bodyResult.data);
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
