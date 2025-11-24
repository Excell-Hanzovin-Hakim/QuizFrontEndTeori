-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_mahasiswa" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nama" TEXT NOT NULL,
    "nim" TEXT NOT NULL,
    "isHadir" BOOLEAN NOT NULL DEFAULT false
);
INSERT INTO "new_mahasiswa" ("id", "isHadir", "nama", "nim") SELECT "id", "isHadir", "nama", "nim" FROM "mahasiswa";
DROP TABLE "mahasiswa";
ALTER TABLE "new_mahasiswa" RENAME TO "mahasiswa";
CREATE UNIQUE INDEX "mahasiswa_nim_key" ON "mahasiswa"("nim");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
