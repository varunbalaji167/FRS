/*
  Warnings:

  - Added the required column `deadline` to the `JobOpening` table without a default value. This is not possible if the table is not empty.
  - Added the required column `position` to the `JobOpening` table without a default value. This is not possible if the table is not empty.
  - Added the required column `specialization` to the `JobOpening` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `JobOpening` ADD COLUMN `deadline` DATETIME(3) NOT NULL,
    ADD COLUMN `location` VARCHAR(191) NOT NULL DEFAULT 'IIT Indore',
    ADD COLUMN `openPositions` INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN `position` VARCHAR(191) NOT NULL,
    ADD COLUMN `specialization` VARCHAR(191) NOT NULL;
