import { NextResponse } from "next/server";
import { getDashboardLogs } from "@/modules/dashboard/dashboard.service";

export async function GET() {
  const data = await getDashboardLogs();
  return NextResponse.json(data);
}
