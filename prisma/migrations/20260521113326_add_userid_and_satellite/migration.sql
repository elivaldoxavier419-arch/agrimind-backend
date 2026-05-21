-- CreateTable
CREATE TABLE "SatelliteData" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userId" INTEGER NOT NULL,
    "fonte" TEXT NOT NULL DEFAULT 'satellite',
    "temperatura" REAL,
    "umidadeAr" REAL,
    "umidadeSolo" REAL,
    "qualidadeAr" REAL,
    "precipitacao" REAL,
    "dataColeta" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SatelliteData_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Leitura" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "temperatura" REAL NOT NULL,
    "umidadeAr" REAL NOT NULL,
    "qualidadeAr" REAL NOT NULL,
    "umidadeSolo" REAL NOT NULL,
    "ventilador" BOOLEAN NOT NULL,
    "bomba" BOOLEAN NOT NULL,
    "userId" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Leitura_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Leitura" ("bomba", "createdAt", "id", "qualidadeAr", "temperatura", "umidadeAr", "umidadeSolo", "ventilador") SELECT "bomba", "createdAt", "id", "qualidadeAr", "temperatura", "umidadeAr", "umidadeSolo", "ventilador" FROM "Leitura";
DROP TABLE "Leitura";
ALTER TABLE "new_Leitura" RENAME TO "Leitura";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
