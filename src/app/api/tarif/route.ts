import { NextRequest, NextResponse } from "next/server";
import {
  getTarifList,
  createTarif,
} from "@/modules/tarif/tarif.service";

export async function GET() {
  const data = await getTarifList();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.id || !body.nama || typeof body.harga_per_kwh !== "number") {
    return NextResponse.json(
      { message: "id, nama, dan harga_per_kwh wajib diisi" },
      { status: 400 }
    );
  }

  const result = await createTarif(body);
  return NextResponse.json(result, { status: 201 });
}
