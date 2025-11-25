export interface Bill {
  id: string;
  asramaId: string;
  tarifId: string;
  kwh: number;
  emisi: number;
  bulan: string;
  tahun: number;
  status_validasi: "PENDING" | "VALID" | "REJECT";
  createdAt?: string;
}
