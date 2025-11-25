import { NextRequest, NextResponse } from "next/server";
import { validateBill } from "@/modules/bills/bills.service";

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.billId || !body.status_validasi || !body.validator) {
    return NextResponse.json(
      { message: "billId, status_validasi, dan validator wajib diisi" },
      { status: 400 }
    );
  }

  if (!["VALID", "REJECT"].includes(body.status_validasi)) {
    return NextResponse.json(
      { message: "status_validasi harus VALID atau REJECT" },
      { status: 400 }
    );
  }

  const result = await validateBill({
    billId: body.billId,
    status_validasi: body.status_validasi,
    validator: body.validator,
    catatan: body.catatan,
  });

  return NextResponse.json(result, { status: 200 });
}
