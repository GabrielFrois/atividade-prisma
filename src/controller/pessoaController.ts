import { PrismaClient } from '../../generated/prisma';
import { Request, Response } from 'express';

const prisma = new PrismaClient();

export const criarPessoa = async (req: Request, res: Response) => {
  try {
    const { nome, email } = req.body;

    if (!nome || !email) {
      return res.status(400).json({ error: 'nome e email são obrigatórios' });
    }

    const novaPessoa = await prisma.pessoa.create({
      data: {
        nome: String(nome),
        email: String(email),
      },
    });

    res.status(201).json(novaPessoa);
  } catch (error: any) {
    res.status(500).json({ error: 'Erro ao criar pessoa', detalhe: error.message });
  }
};

export const listarPessoas = async (_req: Request, res: Response) => {
  try {
    const pessoas = await prisma.pessoa.findMany({
      include: {
        telefones: true,
        carros: true,
      },
    });

    res.status(200).json(pessoas);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao listar pessoas' });
  }
};

export const buscarPessoaPorId = async (req: Request, res: Response) => {
  try {
    const idpessoa = Number(req.params.id);
    if (isNaN(idpessoa)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    const pessoa = await prisma.pessoa.findUnique({
      where: { idpessoa },
      include: {
        telefones: true,
        carros: true,
      },
    });

    if (!pessoa) {
      return res.status(404).json({ error: 'Pessoa não encontrada' });
    }

    res.status(200).json(pessoa);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar pessoa' });
  }
};

export const atualizarPessoa = async (req: Request, res: Response) => {
  try {
    const idpessoa = Number(req.params.id);
    const { nome, email } = req.body;

    if (!nome || !email) {
      return res.status(400).json({ error: 'nome e email são obrigatórios' });
    }

    const pessoaAtualizada = await prisma.pessoa.update({
      where: { idpessoa },
      data: {
        nome: String(nome),
        email: String(email),
      },
    });

    res.status(200).json(pessoaAtualizada);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar pessoa' });
  }
};

export const excluirPessoa = async (req: Request, res: Response) => {
  try {
    const idpessoa = Number(req.params.id);
    if (isNaN(idpessoa)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    await prisma.pessoa.delete({ where: { idpessoa } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Erro ao excluir pessoa' });
  }
};
