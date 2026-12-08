import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { EXCHANGE_RATE_KHR } from "@/lib/utils";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "គ្មានសិទ្ធិចូលប្រើប្រាស់" }, { status: 403 });
  }

  try {
    const [
      approvedOrdersAgg,
      totalOrders,
      pendingApprovals,
      totalProducts,
      newRequests,
    ] = await Promise.all([
      prisma.order.aggregate({
        where: { paymentStatus: "APPROVED" },
        _sum: { totalUsd: true, totalKhr: true },
      }),
      prisma.order.count(),
      prisma.order.count({ where: { paymentStatus: "PENDING" } }),
      prisma.product.count(),
      prisma.customRequest.count({ where: { status: "NEW" } }),
    ]);

    const totalRevenueUsd = Number((approvedOrdersAgg._sum.totalUsd ?? 0).toFixed(2));
    const totalRevenueKhr =
      approvedOrdersAgg._sum.totalKhr ?? Math.round(totalRevenueUsd * EXCHANGE_RATE_KHR);

    return NextResponse.json({
      stats: {
        totalRevenueUsd,
        totalRevenueKhr,
        totalOrders,
        pendingApprovals,
        totalProducts,
        newRequests,
      },
    });
  } catch (error) {
    console.error("GET /api/admin/stats error:", error);
    return NextResponse.json({ error: "មិនអាចទាញយកស្ថិតិបានទេ" }, { status: 500 });
  }
}
