import { PrismaClient } from '../../generated/prisma';
import { Request, Response } from 'express';

const prisma = new PrismaClient();

export const associarPessoaCarro = async (req: Request, res: Response) => {
  try {
    const { idpessoa, idcarro } = req.body;

    if (!idpessoa || !idcarro) {
      return res.status(400).json({ error: 'idpessoa e idcarro são obrigatórios' });
    }

    const associacao = await prisma.pessoaPorCarro.create({
      data: {
        idpessoa: Number(idpessoa),
        idcarro: Number(idcarro),
      },
    });

    res.status(201).json(associacao);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Associação já existente' });
    }
    res.status(500).json({ error: 'Erro ao associar pessoa ao carro', detalhe: error.message });
  }
};

export const listarAssociacoes = async (_req: Request, res: Response) => {
  try {
    const associacoes = await prisma.pessoaPorCarro.findMany({
      include: {
        pessoa: true,
        carro: true,
      },
    });

    res.status(200).json(associacoes);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao listar associações' });
  }
};

export const excluirAssociacao = async (req: Request, res: Response) => {
  try {
    const idpessoa = Number(req.params.idpessoa);
    const idcarro = Number(req.params.idcarro);

    if (isNaN(idpessoa) || isNaN(idcarro)) {
      return res.status(400).json({ error: 'IDs inválidos' });
    }

    await prisma.pessoaPorCarro.delete({
      where: {
        idpessoa_idcarro: {
          idpessoa,
          idcarro,
        },
      },
    });

    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: 'Erro ao excluir associação', detalhe: error.message });
  }
};

export const atualizarAssociacao = async (req: Request, res: Response) => {
  const { idpessoaAntigo, idcarroAntigo } = req.params;
  const { idpessoa, idcarro } = req.body;

  try {
    await prisma.pessoaPorCarro.delete({
      where: {
        idpessoa_idcarro: {
          idpessoa: Number(idpessoaAntigo),
          idcarro: Number(idcarroAntigo),
        },
      },
    });

    const novaAssociacao = await prisma.pessoaPorCarro.create({
      data: {
        idpessoa: Number(idpessoa),
        idcarro: Number(idcarro),
      },
    });

    res.status(200).json(novaAssociacao);
  } catch (error: any) {
    res.status(500).json({
      error: 'Erro ao atualizar associação',
      detalhe: error.message,
    });
  }
};
