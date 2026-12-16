import { NextResponse } from "next/server";
import { CYNBIT_PRODUCTS, CYNBIT_SERVICES } from "@/data/catalog";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    prototype: true,
    officialService: false,
    phase: "phase-0-foundation",
    catalog: {
      services: CYNBIT_SERVICES.length,
      products: CYNBIT_PRODUCTS.length,
    },
  });
}
