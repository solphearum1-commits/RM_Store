import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "ទិន្នន័យមិនត្រឹមត្រូវ" },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase().trim();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "អ៊ីមែលនេះត្រូវបានចុះឈ្មោះរួចហើយ" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(parsed.data.password, 10);

    const user = await prisma.user.create({
      data: {
        name: parsed.data.name.trim(),
        email,
        password: hashedPassword,
        role: "CUSTOMER",
        telegramUsername: parsed.data.telegramUsername?.trim() || null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        telegramUsername: true,
      },
    });

    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "មានបញ្ហាក្នុងការចុះឈ្មោះ សូមព្យាយាមម្តងទៀត" },
      { status: 500 }
    );
  }
}
