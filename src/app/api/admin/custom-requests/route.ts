import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "គ្មានសិទ្ធិចូលប្រើប្រាស់" }, { status: 403 });
  }

  try {
    const requests = await prisma.customRequest.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ requests });
  } catch (error) {
    console.error("GET /api/admin/custom-requests error:", error);
    return NextResponse.json({ error: "មិនអាចទាញយកសំណើសេវាកម្មបានទេ" }, { status: 500 });
  }
}
