import { Router } from 'express';
import {
  associarPessoaCarro,
  listarAssociacoes,
  excluirAssociacao,
  atualizarAssociacao,
} from '../controller/pessoaPorCarroController';

const router = Router();

router.post('/', associarPessoaCarro);
router.get('/', listarAssociacoes);
router.delete('/:idpessoa/:idcarro', excluirAssociacao);
router.put('/:idpessoaAntigo/:idcarroAntigo', atualizarAssociacao);

export default router;
