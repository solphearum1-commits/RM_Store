import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkBakongTransactionByMd5 } from "@/lib/bakong";
import { sendTelegramMessage } from "@/lib/telegram";
import { assignVaultAccountsInTx } from "@/lib/account-vault";

// Simple in-memory per-order cooldown (3 seconds) to protect Bakong API rate limits
const lastCheckMap = new Map<string, number>();

export async function POST(
  _req: Request,
  context: { params: Promise<{ orderCode: string }> }
) {
  try {
    const { orderCode } = await context.params;
    const normalizedCode = orderCode.trim().toUpperCase();

    const order = await prisma.order.findUnique({
      where: { orderCode: normalizedCode },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                title: true,
                deliveryContent: true,
                deliveryFilePath: true,
                deliveryFileName: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: "រកមិនឃើញលេខកូដបញ្ជាទិញនេះទេ" },
        { status: 404 }
      );
    }

    const formatUnlockedItems = (itemsList = order.items) =>
      itemsList.map((item) => ({
        id: item.id,
        productId: item.product.id,
        title: item.product.title,
        deliveryContent: item.product.deliveryContent,
        deliveryFileName: item.product.deliveryFilePath
          ? item.product.deliveryFileName || "download.zip"
          : null,
        deliveredAccount: item.deliveredAccount || null,
      }));

    if (order.paymentStatus === "APPROVED") {
      return NextResponse.json({
        paid: true,
        paymentStatus: "APPROVED",
        message: "ការបញ្ជាទិញនេះត្រូវបានទូទាត់ និងអនុម័តរួចរាល់ហើយ!",
        items: formatUnlockedItems(),
      });
    }

    if (order.paymentStatus === "REJECTED") {
      return NextResponse.json(
        {
          paid: false,
          paymentStatus: "REJECTED",
          message: "ការបញ្ជាទិញនេះត្រូវបានបដិសេធ",
        },
        { status: 400 }
      );
    }

    if (!order.bakongMd5) {
      return NextResponse.json(
        {
          paid: false,
          paymentStatus: order.paymentStatus,
          message: "ការបញ្ជាទិញនេះមិនមាន Dynamic KHQR ទេ សូមរង់ចាំ Admin អនុម័ត",
        },
        { status: 400 }
      );
    }

    // Cooldown check (3s)
    const now = Date.now();
    const lastCheck = lastCheckMap.get(normalizedCode) || 0;
    if (now - lastCheck < 3000) {
      return NextResponse.json({
        paid: false,
        paymentStatus: "PENDING",
        message: "កំពុងពិនិត្យ... សូមរង់ចាំ ៣ វិនាទី",
      });
    }
    lastCheckMap.set(normalizedCode, now);

    // Server-side verification against Bakong Open API
    const result = await checkBakongTransactionByMd5(
      order.bakongMd5,
      order.totalUsd
    );

    if (!result.paid) {
      return NextResponse.json({
        paid: false,
        paymentStatus: "PENDING",
        message: result.message,
      });
    }

    // Anti-replay check: ensure this Bakong transaction hash wasn't already claimed
    if (result.txHash) {
      const existingClaim = await prisma.order.findUnique({
        where: { bakongTxHash: result.txHash },
      });
      if (existingClaim && existingClaim.id !== order.id) {
        return NextResponse.json(
          {
            paid: false,
            paymentStatus: "PENDING",
            message: "ប្រតិបត្តិការ Bakong នេះត្រូវបានប្រើប្រាស់រួចហើយ",
          },
          { status: 409 }
        );
      }
    }

    const updatedOrder = await prisma.$transaction(async (tx) => {
      await tx.order.update({
        where: { id: order.id },
        data: {
          paymentStatus: "APPROVED",
          bakongTxHash: result.txHash ?? null,
          paidAt: new Date(),
        },
      });
      await assignVaultAccountsInTx(tx, order.id, order.orderCode);
      return tx.order.findUniqueOrThrow({
        where: { id: order.id },
        include: {
          items: {
            include: {
              product: {
                select: {
                  id: true,
                  title: true,
                  deliveryContent: true,
                  deliveryFilePath: true,
                  deliveryFileName: true,
                },
              },
            },
          },
        },
      });
    });

    const gmailLine = order.customerGmail
      ? `\n📧 Gmail សម្រាប់ដំឡើង: <code>${order.customerGmail}</code>`
      : "";

    await sendTelegramMessage(
      `✅ <b>Bakong KHQR Auto-Verified!</b>\n🆔 Order: <code>${order.orderCode}</code>\n👤 អតិថិជន: ${order.customerName} (${order.customerTelegram})${gmailLine}\n💵 ទឹកប្រាក់: <b>$${order.totalUsd.toFixed(
        2
      )}</b>\n🔓 ប្រព័ន្ធបានដោះសោទំនិញជូនអតិថិជនដោយស្វ័យប្រវត្តិ!`
    );

    return NextResponse.json({
      paid: true,
      paymentStatus: "APPROVED",
      message: result.message,
      items: formatUnlockedItems(updatedOrder.items),
    });
  } catch (error) {
    console.error("POST /api/orders/[orderCode]/verify-bakong error:", error);
    return NextResponse.json(
      { error: "មានបញ្ហាក្នុងការផ្ទៀងផ្ទាត់ការបង់ប្រាក់" },
      { status: 500 }
    );
  }
}
