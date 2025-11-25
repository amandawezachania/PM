import { NextRequest, NextResponse } from "next/server";
import {
  getAsramaList,
  createAsrama,
} from "@/modules/asrama/asrama.service";

export async function GET() {
  const data = await getAsramaList();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.id || !body.nama || !body.lokasi) {
    return NextResponse.json(
      { message: "id, nama, dan lokasi wajib diisi" },
      { status: 400 }
    );
  }

  const result = await createAsrama(body);
  return NextResponse.json(result, { status: 201 });
}
