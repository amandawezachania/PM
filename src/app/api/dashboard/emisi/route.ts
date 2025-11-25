import { NextRequest, NextResponse } from "next/server";
import { getDashboardEmisi } from "@/modules/dashboard/dashboard.service";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const bulan = searchParams.get("bulan") ?? "";
  const tahunParam = searchParams.get("tahun") ?? "";
  const tahun = Number(tahunParam);

  if (!bulan || !tahunParam || Number.isNaN(tahun)) {
    return NextResponse.json(
      { message: "bulan dan tahun wajib diisi" },
      { status: 400 }
    );
  }

  const data = await getDashboardEmisi(bulan, tahun);
  return NextResponse.json(data);
}
