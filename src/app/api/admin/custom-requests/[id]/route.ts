import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { updateCustomRequestStatusSchema } from "@/lib/validations";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "គ្មានសិទ្ធិចូលប្រើប្រាស់" }, { status: 403 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateCustomRequestStatusSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "ស្ថានភាពសំណើមិនត្រឹមត្រូវ" }, { status: 400 });
    }

    const requestRecord = await prisma.customRequest.update({
      where: { id },
      data: { status: parsed.data.status },
    });

    return NextResponse.json({ request: requestRecord });
  } catch (error) {
    console.error("PATCH /api/admin/custom-requests/[id] error:", error);
    return NextResponse.json(
      { error: "មិនអាចធ្វើបច្ចុប្បន្នភាពស្ថានភាពសំណើបានទេ" },
      { status: 500 }
    );
  }
}
