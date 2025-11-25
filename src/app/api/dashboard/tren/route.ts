import { NextRequest, NextResponse } from "next/server";
import { getDashboardTrend } from "@/modules/dashboard/dashboard.service";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const tahunParam = searchParams.get("tahun") ?? "";
  const tahun = Number(tahunParam);

  if (!tahunParam || Number.isNaN(tahun)) {
    return NextResponse.json(
      { message: "tahun wajib diisi" },
      { status: 400 }
    );
  }

  const data = await getDashboardTrend(tahun);
  return NextResponse.json(data);
}
