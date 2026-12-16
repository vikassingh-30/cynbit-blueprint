import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  demoInquirySchema,
  formatZodValidationError,
} from "@/lib/validation/blueprint";
import type { DemoInquiryReceipt } from "@/types/blueprint";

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

  const parsed = demoInquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      formatZodValidationError(
        parsed.error,
        "Invalid demo inquiry submission. Please check the highlighted fields."
      ),
      { status: 400 }
    );
  }

  const data = parsed.data;
  const rawNote = data.message?.trim() || data.blueprintSummary?.trim() || "";
  const messagePreview =
    rawNote.length > 180 ? `${rawNote.slice(0, 177)}...` : rawNote;

  const receipt: DemoInquiryReceipt = {
    demoMode: true,
    transmittedToCynbit: false,
    storedInDatabase: false,
    referenceId: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    receivedAtIso: new Date().toISOString(),
    mode: data.mode,
    notice:
      "Simulated demonstration receipt only. No inquiry was transmitted to Cynbit Technologies, emailed, or stored in any database.",
    payloadSummary: {
      contactName: data.fullName,
      company: data.company || undefined,
      industry: data.industry || undefined,
      originatingContext: data.entryContext
        ? `${data.entryContext.label} (${data.entryContext.kind})`
        : undefined,
      selectedOfferings: data.selectedRecommendations ?? [],
      messagePreview:
        messagePreview || "Guided discovery brief attached (no custom message).",
    },
  };

  return NextResponse.json({ receipt }, { status: 200 });
}
