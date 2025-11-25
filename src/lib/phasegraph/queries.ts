import phasegraph from "./client";

// ASRAMA
export async function createAsramaNode(data: {
  id: string;
  nama: string;
  lokasi: string;
  kapasitas?: number;
}) {
  return phasegraph.post("/nodes/Asrama", data);
}

export async function getAllAsrama() {
  return phasegraph.get("/nodes/Asrama");
}

export async function updateAsramaNode(id: string, data: any) {
  return phasegraph.put(`/nodes/Asrama/${id}`, data);
}

export async function deleteAsramaNode(id: string) {
  return phasegraph.delete(`/nodes/Asrama/${id}`);
}

// TARIF
export async function createTarifNode(data: {
  id: string;
  nama: string;
  harga_per_kwh: number;
  keterangan?: string;
}) {
  return phasegraph.post("/nodes/Tarif", data);
}

export async function getAllTarif() {
  return phasegraph.get("/nodes/Tarif");
}

export async function updateTarifNode(id: string, data: any) {
  return phasegraph.put(`/nodes/Tarif/${id}`, data);
}

export async function deleteTarifNode(id: string) {
  return phasegraph.delete(`/nodes/Tarif/${id}`);
}

// BILLS + RELATIONS
export async function createBillWithRelations(data: {
  id: string;
  asramaId: string;
  tarifId: string;
  kwh: number;
  emisi: number;
  bulan: string;
  tahun: number;
  status_validasi: string;
}) {
  await phasegraph.post("/nodes/Bill", data);

  await phasegraph.post("/edges/HAS_BILL", {
    from: data.asramaId,
    to: data.id,
  });

  await phasegraph.post("/edges/USE_TARIF", {
    from: data.id,
    to: data.tarifId,
  });

  return { success: true };
}

export async function getAllBills() {
  return phasegraph.get("/nodes/Bill");
}

export async function updateBillStatus(id: string, status_validasi: string) {
  return phasegraph.put(`/nodes/Bill/${id}`, { status_validasi });
}

// DASHBOARD & LOGS
export async function getEmisiByAsrama(bulan: string, tahun: number) {
  return phasegraph.get("/analytics/emisi-by-asrama", {
    params: { bulan, tahun },
  });
}

export async function getTrendEmisi(tahun: number) {
  return phasegraph.get("/analytics/trend-emisi", {
    params: { tahun },
  });
}

export async function createValidationLog(data: {
  billId: string;
  status_validasi: string;
  validator: string;
  catatan?: string;
}) {
  return phasegraph.post("/nodes/ValidationLog", data);
}

export async function getValidationLogs() {
  return phasegraph.get("/nodes/ValidationLog");
}
