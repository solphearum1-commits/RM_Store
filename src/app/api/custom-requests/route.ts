import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createCustomRequestSchema } from "@/lib/validations";
import { notifyCustomRequest } from "@/lib/telegram";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createCustomRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "ទិន្នន័យសំណើមិនត្រឹមត្រូវ" },
        { status: 400 }
      );
    }

    const customRequest = await prisma.customRequest.create({
      data: {
        customerName: parsed.data.customerName.trim(),
        telegramContact: parsed.data.telegramContact.trim(),
        serviceType: parsed.data.serviceType.trim(),
        budget: parsed.data.budget.trim(),
        details: parsed.data.details.trim(),
        status: "NEW",
      },
    });

    await notifyCustomRequest({
      customerName: customRequest.customerName,
      telegramContact: customRequest.telegramContact,
      serviceType: customRequest.serviceType,
      budget: customRequest.budget,
      details: customRequest.details,
    });

    return NextResponse.json({ customRequest }, { status: 201 });
  } catch (error) {
    console.error("POST /api/custom-requests error:", error);
    return NextResponse.json(
      { error: "មិនអាចផ្ញើសំណើបានទេ សូមព្យាយាមម្តងទៀត" },
      { status: 500 }
    );
  }
}
