import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getAuthSession } from "@/lib/auth";

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "សូមបញ្ចូលពាក្យសម្ងាត់បច្ចុប្បន្ន"),
  newPassword: z
    .string()
    .min(8, "ពាក្យសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៨ តួអក្សរ"),
});

export async function POST(req: Request) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "សូមចូលគណនីជាមុនសិន" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "ទិន្នន័យមិនត្រឹមត្រូវ" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });
    if (!user) {
      return NextResponse.json({ error: "រកមិនឃើញគណនីទេ" }, { status: 404 });
    }

    const validCurrent = await bcrypt.compare(
      parsed.data.currentPassword,
      user.password
    );
    if (!validCurrent) {
      return NextResponse.json(
        { error: "ពាក្យសម្ងាត់បច្ចុប្បន្នមិនត្រឹមត្រូវទេ" },
        { status: 400 }
      );
    }

    const hashedNew = await bcrypt.hash(parsed.data.newPassword, 12);
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedNew },
    });

    return NextResponse.json({
      message: "បានប្តូរពាក្យសម្ងាត់ដោយជោគជ័យ!",
    });
  } catch (error) {
    console.error("POST /api/auth/change-password error:", error);
    return NextResponse.json(
      { error: "មិនអាចប្តូរពាក្យសម្ងាត់បានទេ" },
      { status: 500 }
    );
  }
}
