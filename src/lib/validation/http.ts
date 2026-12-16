import { NextResponse } from "next/server";

export const MAX_BLUEPRINT_REQUEST_BYTES = 32_768;

export type JsonBodyResult =
  | { ok: true; data: unknown }
  | { ok: false; response: NextResponse };

/**
 * Reads and parses a JSON request body while enforcing an upper byte limit so
 * oversized payloads are rejected before parsing.
 */
export async function readBoundedJsonBody(
  request: Request,
  maxBytes = MAX_BLUEPRINT_REQUEST_BYTES
): Promise<JsonBodyResult> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      return {
        ok: false,
        response: NextResponse.json(
          {
            error: "Request payload exceeds maximum allowed size.",
            fieldErrors: {},
            formErrors: [`Request body must not exceed ${maxBytes} bytes.`],
          },
          { status: 413 }
        ),
      };
    }
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "Unable to read request body.",
          fieldErrors: {},
          formErrors: ["Request body could not be read."],
        },
        { status: 400 }
      ),
    };
  }

  if (Buffer.byteLength(rawText, "utf8") > maxBytes) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "Request payload exceeds maximum allowed size.",
          fieldErrors: {},
          formErrors: [`Request body must not exceed ${maxBytes} bytes.`],
        },
        { status: 413 }
      ),
    };
  }

  try {
    const data: unknown = JSON.parse(rawText);
    return { ok: true, data };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "Malformed JSON request body.",
          fieldErrors: {},
          formErrors: ["Request body must be valid JSON."],
        },
        { status: 400 }
      ),
    };
  }
}
