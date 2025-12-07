/*
  Warnings:

  - A unique constraint covering the columns `[blockNumber]` on the table `UserData` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "UserData_blockNumber_key" ON "UserData"("blockNumber");
