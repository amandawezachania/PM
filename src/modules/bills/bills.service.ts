import { createBillWithRelations, getAllBills, updateBillStatus, createValidationLog } from "@/lib/phasegraph/queries";
import { Bill } from "./bills.model";

const FAKTOR_EMISI = Number(process.env.FAKTOR_EMISI_PLN ?? "0.85");

export async function createBill(payload: Omit<Bill, "emisi">) {
  const emisi = payload.kwh * FAKTOR_EMISI;

  const finalBill: Bill = {
    ...payload,
    emisi,
  };

  await createBillWithRelations({
    id: finalBill.id,
    asramaId: finalBill.asramaId,
    tarifId: finalBill.tarifId,
    kwh: finalBill.kwh,
    emisi: finalBill.emisi,
    bulan: finalBill.bulan,
    tahun: finalBill.tahun,
    status_validasi: finalBill.status_validasi,
  });

  return { message: "Bill created with emission", emisi };
}

export async function getBills(): Promise<Bill[]> {
  const res = await getAllBills();
  return res.data.nodes ?? [];
}

export async function validateBill(payload: {
  billId: string;
  status_validasi: "VALID" | "REJECT";
  validator: string;
  catatan?: string;
}) {
  await updateBillStatus(payload.billId, payload.status_validasi);

  await createValidationLog({
    billId: payload.billId,
    status_validasi: payload.status_validasi,
    validator: payload.validator,
    catatan: payload.catatan,
  });

  return { message: "Bill validated" };
}
