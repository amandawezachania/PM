import { NextRequest, NextResponse } from "next/server";
import { createBill, getBills } from "@/modules/bills/bills.service";

export async function GET() {
  const data = await getBills();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.id || !body.asramaId || !body.tarifId || typeof body.kwh !== "number") {
    return NextResponse.json(
      { message: "id, asramaId, tarifId, dan kwh wajib diisi" },
      { status: 400 }
    );
  }

  const result = await createBill({
    id: body.id,
    asramaId: body.asramaId,
    tarifId: body.tarifId,
    kwh: body.kwh,
    bulan: body.bulan,
    tahun: body.tahun,
    status_validasi: "PENDING",
  });

  return NextResponse.json(result, { status: 201 });
}
