-- CreateEnum
CREATE TYPE "public"."TokenType" AS ENUM ('EMAIL_VERIFICATION', 'PASSWORD_RESET');

-- AlterTable
ALTER TABLE "public"."VerificationToken" ADD COLUMN     "type" "public"."TokenType",
ADD COLUMN     "usedAt" TIMESTAMP(3);
