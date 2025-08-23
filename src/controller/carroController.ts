import { PrismaClient } from '../../generated/prisma';
import { Request, Response } from 'express';

const prisma = new PrismaClient();

export const criarCarro = async (req: Request, res: Response) => {
  try {
    const { modelo, marca, ano } = req.body;

    if (!modelo || !marca || typeof ano !== 'number') {
      return res.status(400).json({ error: 'modelo, marca e ano são obrigatórios' });
    }

    const novoCarro = await prisma.carro.create({
      data: {
        modelo: String(modelo),
        marca: String(marca),
        ano: Number(ano),
      },
    });

    res.status(201).json(novoCarro);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar carro' });
  }
};

export const listarCarros = async (_req: Request, res: Response) => {
  try {
    const carros = await prisma.carro.findMany();
    res.status(200).json(carros);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao listar carros' });
  }
};

export const buscarCarroPorId = async (req: Request, res: Response) => {
  try {
    const idcarro = Number(req.params.id);

    if (isNaN(idcarro)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    const carro = await prisma.carro.findUnique({ where: { idcarro } });

    if (!carro) {
      return res.status(404).json({ error: 'Carro não encontrado' });
    }

    res.status(200).json(carro);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar carro' });
  }
};

export const atualizarCarro = async (req: Request, res: Response) => {
  try {
    const idcarro = Number(req.params.id);
    const { modelo, marca, ano } = req.body;

    if (!modelo || !marca || typeof ano !== 'number') {
      return res.status(400).json({ error: 'modelo, marca e ano são obrigatórios' });
    }

    const carroAtualizado = await prisma.carro.update({
      where: { idcarro },
      data: {
        modelo: String(modelo),
        marca: String(marca),
        ano: Number(ano),
      },
    });

    res.status(200).json(carroAtualizado);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar carro' });
  }
};

export const excluirCarro = async (req: Request, res: Response) => {
  try {
    const idcarro = Number(req.params.id);

    if (isNaN(idcarro)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    await prisma.carro.delete({ where: { idcarro } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Erro ao excluir carro' });
  }
};
