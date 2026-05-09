/*
  Warnings:

  - A unique constraint covering the columns `[id,userId]` on the table `ApiKey` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "ApiKey_id_userId_key" ON "ApiKey"("id", "userId");
