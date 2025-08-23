/*
  Warnings:

  - The primary key for the `carro` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `carro` table. All the data in the column will be lost.
  - The primary key for the `pessoa` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `pessoa` table. All the data in the column will be lost.
  - The primary key for the `pessoa_por_carro` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `carroId` on the `pessoa_por_carro` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `pessoa_por_carro` table. All the data in the column will be lost.
  - You are about to drop the column `pessoaId` on the `pessoa_por_carro` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[idpessoa,idcarro]` on the table `pessoa_por_carro` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `idcarro` to the `pessoa_por_carro` table without a default value. This is not possible if the table is not empty.
  - Added the required column `idpessoa` to the `pessoa_por_carro` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."pessoa_por_carro" DROP CONSTRAINT "pessoa_por_carro_carroId_fkey";

-- DropForeignKey
ALTER TABLE "public"."pessoa_por_carro" DROP CONSTRAINT "pessoa_por_carro_pessoaId_fkey";

-- DropIndex
DROP INDEX "public"."pessoa_por_carro_pessoaId_carroId_key";

-- AlterTable
ALTER TABLE "public"."carro" DROP CONSTRAINT "carro_pkey",
DROP COLUMN "id",
ADD COLUMN     "idcarro" SERIAL NOT NULL,
ADD CONSTRAINT "carro_pkey" PRIMARY KEY ("idcarro");

-- AlterTable
ALTER TABLE "public"."pessoa" DROP CONSTRAINT "pessoa_pkey",
DROP COLUMN "id",
ADD COLUMN     "idpessoa" SERIAL NOT NULL,
ADD CONSTRAINT "pessoa_pkey" PRIMARY KEY ("idpessoa");

-- AlterTable
ALTER TABLE "public"."pessoa_por_carro" DROP CONSTRAINT "pessoa_por_carro_pkey",
DROP COLUMN "carroId",
DROP COLUMN "id",
DROP COLUMN "pessoaId",
ADD COLUMN     "idcarro" INTEGER NOT NULL,
ADD COLUMN     "idpessoa" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "public"."telefone" (
    "idtelefone" SERIAL NOT NULL,
    "idpessoa" INTEGER NOT NULL,
    "numero" TEXT NOT NULL,

    CONSTRAINT "telefone_pkey" PRIMARY KEY ("idtelefone")
);

-- CreateIndex
CREATE UNIQUE INDEX "pessoa_por_carro_idpessoa_idcarro_key" ON "public"."pessoa_por_carro"("idpessoa", "idcarro");

-- AddForeignKey
ALTER TABLE "public"."pessoa_por_carro" ADD CONSTRAINT "pessoa_por_carro_idpessoa_fkey" FOREIGN KEY ("idpessoa") REFERENCES "public"."pessoa"("idpessoa") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."pessoa_por_carro" ADD CONSTRAINT "pessoa_por_carro_idcarro_fkey" FOREIGN KEY ("idcarro") REFERENCES "public"."carro"("idcarro") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."telefone" ADD CONSTRAINT "telefone_idpessoa_fkey" FOREIGN KEY ("idpessoa") REFERENCES "public"."pessoa"("idpessoa") ON DELETE RESTRICT ON UPDATE CASCADE;
