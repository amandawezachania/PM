import {
  createAsramaNode,
  getAllAsrama,
  updateAsramaNode,
  deleteAsramaNode,
} from "@/lib/phasegraph/queries";
import { Asrama } from "./asrama.model";

export async function getAsramaList(): Promise<Asrama[]> {
  const res = await getAllAsrama();
  return res.data.nodes ?? [];
}

export async function createAsrama(payload: Asrama) {
  await createAsramaNode(payload);
  return { message: "Asrama created" };
}

export async function updateAsrama(id: string, payload: Partial<Asrama>) {
  await updateAsramaNode(id, payload);
  return { message: "Asrama updated" };
}

export async function deleteAsrama(id: string) {
  await deleteAsramaNode(id);
  return { message: "Asrama deleted" };
}
