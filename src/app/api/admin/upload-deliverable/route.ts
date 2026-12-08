import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { requireAdmin } from "@/lib/auth";

const MAX_ZIP_BYTES = 200 * 1024 * 1024; // 200MB

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "គ្មានសិទ្ធិចូលប្រើប្រាស់" },
      { status: 403 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "សូមជ្រើសរើស Folder ឬឯកសារ ZIP" },
        { status: 400 }
      );
    }

    const originalName = file.name || "deliverable.zip";
    if (!originalName.toLowerCase().endsWith(".zip")) {
      return NextResponse.json(
        { error: "អនុញ្ញាតតែឯកសារ .zip ប៉ុណ្ណោះ" },
        { status: 400 }
      );
    }

    if (file.size <= 0) {
      return NextResponse.json(
        { error: "ឯកសារ ZIP ទទេ មិនអាចផ្ទុកឡើងបានទេ" },
        { status: 400 }
      );
    }

    if (file.size > MAX_ZIP_BYTES) {
      return NextResponse.json(
        { error: "ទំហំឯកសារ ZIP មិនត្រូវលើស 200MB ឡើយ" },
        { status: 400 }
      );
    }

    const cleanDisplayName = originalName
      .replace(/[/\\?%*:|"<>]/g, "-")
      .trim();

    const storedFileName = `kds-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.zip`;

    const storageDir = path.join(process.cwd(), "storage", "deliverables");
    await mkdir(storageDir, { recursive: true });

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(path.join(storageDir, storedFileName), buffer);

    return NextResponse.json(
      {
        deliveryFilePath: storedFileName,
        deliveryFileName: cleanDisplayName.endsWith(".zip")
          ? cleanDisplayName
          : `${cleanDisplayName}.zip`,
        sizeBytes: buffer.length,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/upload-deliverable error:", error);
    return NextResponse.json(
      { error: "មិនអាចផ្ទុកឯកសារ ZIP ឡើងបានទេ" },
      { status: 500 }
    );
  }
}
