import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthSession } from "@/lib/auth";
import { createOrderSchema } from "@/lib/validations";
import { EXCHANGE_RATE_KHR } from "@/lib/utils";
import { notifyNewOrder } from "@/lib/telegram";
import { generateDynamicKhqr } from "@/lib/bakong";
import { assignVaultAccountsInTx } from "@/lib/account-vault";

async function generateOrderCode(): Promise<string> {
  const count = await prisma.order.count();
  let seq = 1001 + count;
  while (true) {
    const code = `KDS-${seq}`;
    const exists = await prisma.order.findUnique({ where: { orderCode: code } });
    if (!exists) return code;
    seq += 1;
  }
}

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "សូមចូលគណនីជាមុនសិន" },
        { status: 401 }
      );
    }

    const orders = await prisma.order.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                title: true,
                slug: true,
                category: true,
                imageUrl: true,
                deliveryContent: true,
                deliveryFilePath: true,
                deliveryFileName: true,
              },
            },
          },
        },
      },
    });

    // Only expose deliveryContent & ZIP download metadata when the order is APPROVED
    const sanitized = orders.map((order) => ({
      ...order,
      items: order.items.map((item) => ({
        ...item,
        product: {
          id: item.product.id,
          title: item.product.title,
          slug: item.product.slug,
          category: item.product.category,
          imageUrl: item.product.imageUrl,
          deliveryContent:
            order.paymentStatus === "APPROVED"
              ? item.product.deliveryContent
              : null,
          deliveryFileName:
            order.paymentStatus === "APPROVED" && item.product.deliveryFilePath
              ? item.product.deliveryFileName || "download.zip"
              : null,
        },
      })),
    }));

    return NextResponse.json({ orders: sanitized });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { error: "មិនអាចទាញយកប្រវត្តិការបញ្ជាទិញបានទេ" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "សូមចូលគណនី (Login) ជាមុនសិន ទើបអាចទិញផលិតផលបាន" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "ទិន្នន័យការបញ្ជាទិញមិនត្រឹមត្រូវ" },
        { status: 400 }
      );
    }

    const { customerName, customerTelegram, customerGmail, receiptImageUrl, items } =
      parsed.data;
    const productIds = items.map((i) => i.productId);

    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, isActive: true },
    });

    if (products.length !== productIds.length) {
      return NextResponse.json(
        { error: "មានផលិតផលខ្លះមិនមាននៅក្នុងប្រព័ន្ធ ឬត្រូវបានបិទ" },
        { status: 400 }
      );
    }

    const productMap = new Map(products.map((p) => [p.id, p]));
    const accountProducts = products.filter((p) => p.category === "ACCOUNT");
    const normalizedGmail = (customerGmail || "").trim().toLowerCase();

    if (accountProducts.length > 0) {
      const vaultCounts = await prisma.accountStockItem.groupBy({
        by: ["productId"],
        where: {
          productId: { in: accountProducts.map((p) => p.id) },
          isUsed: false,
        },
        _count: { _all: true },
      });
      const vaultMap = new Map(
        vaultCounts.map((v) => [v.productId, v._count._all])
      );
      const needsCustomerGmail = accountProducts.some(
        (p) => (vaultMap.get(p.id) || 0) === 0
      );

      if (needsCustomerGmail) {
        const gmailRegex = /^[a-z0-9._%+-]+@gmail\.com$/i;
        if (!normalizedGmail || !gmailRegex.test(normalizedGmail)) {
          return NextResponse.json(
            { error: "សូមបញ្ចូលអ៊ីមែល Gmail ត្រឹមត្រូវសម្រាប់អាខោន Gemini Pro" },
            { status: 400 }
          );
        }
      }
    }

    let totalUsd = 0;

    for (const item of items) {
      const product = productMap.get(item.productId)!;
      if (product.buildStatus !== "CREATED") {
        const reason =
          product.buildStatus === "NOT_OPEN"
            ? "មិនទាន់បើកនៅឡើយទេ"
            : product.buildStatus === "IN_PROGRESS"
            ? "កំពុងធ្វើមិនទាន់រួចរាល់ទេ"
            : "មិនទាន់បានបង្កើតរួចរាល់នៅឡើយទេ";
        return NextResponse.json(
          { error: `ផលិតផល "${product.title}" ${reason}` },
          { status: 400 }
        );
      }
      if (product.category === "ACCOUNT" && product.stock < item.quantity) {
        return NextResponse.json(
          { error: `ផលិតផល "${product.title}" មិនមានស្តុកគ្រប់គ្រាន់ទេ` },
          { status: 400 }
        );
      }
      totalUsd += product.priceUsd * item.quantity;
    }

    // Safely resolve logged-in userId against current DB (prevents FK error on stale session cookies)
    let resolvedUserId: string | null = null;
    if (session?.user?.id) {
      const existingById = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { id: true },
      });
      if (existingById) {
        resolvedUserId = existingById.id;
      } else if (session.user.email) {
        const existingByEmail = await prisma.user.findUnique({
          where: { email: session.user.email },
          select: { id: true },
        });
        resolvedUserId = existingByEmail?.id ?? null;
      }
    }

    totalUsd = Number(totalUsd.toFixed(2));
    const isFreeOrder = totalUsd <= 0;
    const totalKhr = isFreeOrder ? 0 : Math.round(totalUsd * EXCHANGE_RATE_KHR);
    const orderCode = await generateOrderCode();

    // Generate Dynamic Bakong KHQR only for paid orders (> $0)
    const generatedKhqr = isFreeOrder
      ? null
      : await generateDynamicKhqr({
          amountUsd: totalUsd,
          orderCode,
        });

    const order = await prisma.$transaction(async (tx) => {
      for (const item of items) {
        const prod = productMap.get(item.productId)!;
        if (prod.category === "ACCOUNT") {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { decrement: item.quantity } },
          });
        }
      }

      const created = await tx.order.create({
        data: {
          orderCode,
          userId: resolvedUserId,
          customerName: (customerName || "អតិថិជន KHQR").trim() || "អតិថិជន KHQR",
          customerTelegram: (customerTelegram || "KHQR Instant").trim() || "KHQR Instant",
          customerGmail: normalizedGmail || null,
          totalUsd,
          totalKhr,
          paymentStatus: isFreeOrder ? "APPROVED" : "PENDING",
          paidAt: isFreeOrder ? new Date() : null,
          receiptImageUrl: isFreeOrder
            ? "FREE"
            : (receiptImageUrl || "").trim(),
          khqrString: generatedKhqr?.khqrString ?? null,
          bakongMd5: generatedKhqr?.md5 ?? null,
          items: {
            create: items.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              priceUsd: productMap.get(item.productId)!.priceUsd,
            })),
          },
        },
        include: {
          items: {
            include: {
              product: {
                select: {
                  id: true,
                  title: true,
                  slug: true,
                  category: true,
                  deliveryContent: true,
                  deliveryFileName: true,
                },
              },
            },
          },
        },
      });

      if (isFreeOrder) {
        await assignVaultAccountsInTx(tx, created.id, created.orderCode);
        return tx.order.findUniqueOrThrow({
          where: { id: created.id },
          include: {
            items: {
              include: {
                product: {
                  select: {
                    id: true,
                    title: true,
                    slug: true,
                    category: true,
                    deliveryContent: true,
                    deliveryFileName: true,
                  },
                },
              },
            },
          },
        });
      }

      return created;
    });

    // Fire Telegram alert (non-blocking failure)
    await notifyNewOrder({
      orderCode: order.orderCode,
      customerName: order.customerName,
      customerTelegram: order.customerTelegram,
      customerGmail: order.customerGmail,
      totalUsd: order.totalUsd,
      totalKhr: order.totalKhr,
      receiptImageUrl: order.receiptImageUrl || "(រង់ចាំបង់ប្រាក់តាម Bakong KHQR)",
      items: order.items.map((i) => ({
        title: i.product.title,
        quantity: i.quantity,
        priceUsd: i.priceUsd,
      })),
    });

    return NextResponse.json(
      {
        order: {
          id: order.id,
          orderCode: order.orderCode,
          customerGmail: order.customerGmail,
          totalUsd: order.totalUsd,
          totalKhr: order.totalKhr,
          paymentStatus: order.paymentStatus,
          qrImageDataUrl: generatedKhqr?.qrImageDataUrl ?? null,
          expiresAt: generatedKhqr?.expiresAt ?? null,
        },
        ...(isFreeOrder
          ? {
              unlockedItems: order.items.map((i) => ({
                id: i.id,
                productId: i.product.id,
                title: i.product.title,
                deliveryContent: i.product.deliveryContent,
                deliveryFileName: i.product.deliveryFileName,
                deliveredAccount: i.deliveredAccount,
              })),
            }
          : {}),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { error: "មានបញ្ហាក្នុងការបង្កើតការបញ្ជាទិញ សូមព្យាយាមម្តងទៀត" },
      { status: 500 }
    );
  }
}
