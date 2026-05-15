/*
  Warnings:

  - You are about to drop the `SocialLink` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TechStack` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_ProfileToTechStack` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_ProjectToTechStack` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "SocialLink" DROP CONSTRAINT "SocialLink_profileId_fkey";

-- DropForeignKey
ALTER TABLE "_ProfileToTechStack" DROP CONSTRAINT "_ProfileToTechStack_A_fkey";

-- DropForeignKey
ALTER TABLE "_ProfileToTechStack" DROP CONSTRAINT "_ProfileToTechStack_B_fkey";

-- DropForeignKey
ALTER TABLE "_ProjectToTechStack" DROP CONSTRAINT "_ProjectToTechStack_A_fkey";

-- DropForeignKey
ALTER TABLE "_ProjectToTechStack" DROP CONSTRAINT "_ProjectToTechStack_B_fkey";

-- DropTable
DROP TABLE "SocialLink";

-- DropTable
DROP TABLE "TechStack";

-- DropTable
DROP TABLE "_ProfileToTechStack";

-- DropTable
DROP TABLE "_ProjectToTechStack";
