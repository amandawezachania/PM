import {
  createTarifNode,
  getAllTarif,
  updateTarifNode,
  deleteTarifNode,
} from "@/lib/phasegraph/queries";
import { Tarif } from "./tarif.model";

export async function getTarifList(): Promise<Tarif[]> {
  const res = await getAllTarif();
  return res.data.nodes ?? [];
}

export async function createTarif(payload: Tarif) {
  await createTarifNode(payload);
  return { message: "Tarif created" };
}

export async function updateTarif(id: string, payload: Partial<Tarif>) {
  await updateTarifNode(id, payload);
  return { message: "Tarif updated" };
}

export async function deleteTarif(id: string) {
  await deleteTarifNode(id);
  return { message: "Tarif deleted" };
}
