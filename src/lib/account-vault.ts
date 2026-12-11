import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

/**
 * Atomically claims unused pre-loaded accounts from AccountStockItem
 * for each OrderItem when an order becomes APPROVED, and saves them to
 * OrderItem.deliveredAccount so the customer can view them anytime.
 */
export async function assignVaultAccountsInTx(
  tx: Prisma.TransactionClient,
  orderId: string,
  orderCode: string
): Promise<void> {
  const items = await tx.orderItem.findMany({
    where: { orderId },
    select: {
      id: true,
      productId: true,
      quantity: true,
      deliveredAccount: true,
    },
  });

  for (const item of items) {
    if (item.deliveredAccount) continue;

    const available = await tx.accountStockItem.findMany({
      where: { productId: item.productId, isUsed: false },
      orderBy: { createdAt: "asc" },
      take: item.quantity,
    });

    if (available.length === 0) continue;

    const now = new Date();
    const claimedIds = available.map((a) => a.id);

    await tx.accountStockItem.updateMany({
      where: { id: { in: claimedIds }, isUsed: false },
      data: {
        isUsed: true,
        orderCode,
        assignedAt: now,
      },
    });

    const combined = available
      .map((a, idx) =>
        available.length > 1 ? `#${idx + 1}: ${a.credentials}` : a.credentials
      )
      .join("\n");

    await tx.orderItem.update({
      where: { id: item.id },
      data: { deliveredAccount: combined },
    });
  }
}

/**
 * Syncs product.stock with the remaining unused vault accounts
 * whenever vault items exist for that product.
 */
export async function syncProductStockFromVault(
  productId: string
): Promise<number | null> {
  const totalCount = await prisma.accountStockItem.count({
    where: { productId },
  });
  if (totalCount === 0) return null;

  const availableCount = await prisma.accountStockItem.count({
    where: { productId, isUsed: false },
  });

  await prisma.product.update({
    where: { id: productId },
    data: { stock: availableCount },
  });

  return availableCount;
}
