-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_GearItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "price" REAL NOT NULL,
    "category" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'WISH',
    "userId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "GearItem_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_GearItem" ("category", "createdAt", "id", "name", "price", "userId") SELECT "category", "createdAt", "id", "name", "price", "userId" FROM "GearItem";
DROP TABLE "GearItem";
ALTER TABLE "new_GearItem" RENAME TO "GearItem";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
