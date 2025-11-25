import { getEmisiByAsrama, getTrendEmisi, getValidationLogs } from "@/lib/phasegraph/queries";

export async function getDashboardEmisi(bulan: string, tahun: number) {
  const res = await getEmisiByAsrama(bulan, tahun);
  return res.data;
}

export async function getDashboardTrend(tahun: number) {
  const res = await getTrendEmisi(tahun);
  return res.data;
}

export async function getDashboardLogs() {
  const res = await getValidationLogs();
  return res.data.nodes ?? [];
}
