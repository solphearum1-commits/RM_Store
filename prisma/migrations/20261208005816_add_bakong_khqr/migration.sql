-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Order" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "orderCode" TEXT NOT NULL,
    "userId" TEXT,
    "customerName" TEXT NOT NULL,
    "customerTelegram" TEXT NOT NULL,
    "totalUsd" REAL NOT NULL,
    "totalKhr" INTEGER NOT NULL,
    "paymentStatus" TEXT NOT NULL DEFAULT 'PENDING',
    "receiptImageUrl" TEXT NOT NULL DEFAULT '',
    "khqrString" TEXT,
    "bakongMd5" TEXT,
    "bakongTxHash" TEXT,
    "paidAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Order" ("createdAt", "customerName", "customerTelegram", "id", "orderCode", "paymentStatus", "receiptImageUrl", "totalKhr", "totalUsd", "userId") SELECT "createdAt", "customerName", "customerTelegram", "id", "orderCode", "paymentStatus", "receiptImageUrl", "totalKhr", "totalUsd", "userId" FROM "Order";
DROP TABLE "Order";
ALTER TABLE "new_Order" RENAME TO "Order";
CREATE UNIQUE INDEX "Order_orderCode_key" ON "Order"("orderCode");
CREATE UNIQUE INDEX "Order_bakongTxHash_key" ON "Order"("bakongTxHash");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
