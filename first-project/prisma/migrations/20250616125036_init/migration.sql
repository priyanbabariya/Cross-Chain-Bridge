-- CreateEnum
CREATE TYPE "StatusOptions" AS ENUM ('pending', 'completed');

-- CreateTable
CREATE TABLE "UserData" (
    "id" SERIAL NOT NULL,
    "userAddress" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "status" "StatusOptions" NOT NULL,
    "txHash" TEXT NOT NULL,

    CONSTRAINT "UserData_pkey" PRIMARY KEY ("id")
);
