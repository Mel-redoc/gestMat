-- CreateTable
CREATE TABLE "User" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Materiel" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "n_materiel" TEXT NOT NULL,
    "design" TEXT NOT NULL,
    "etat" TEXT NOT NULL,
    "quantite" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Materiel_n_materiel_key" ON "Materiel"("n_materiel");
