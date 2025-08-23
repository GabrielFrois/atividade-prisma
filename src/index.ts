import express from 'express';
import cors from 'cors';
import carroRoutes from './routes/carroRoutes';
import pessoaRoutes from './routes/pessoaRoutes';
import pessoaPorCarroRoutes from './routes/pessoaPorCarroRoutes';


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/carros', carroRoutes);
app.use('/pessoas', pessoaRoutes);
app.use('/associacoes', pessoaPorCarroRoutes); 

app.get('/', (_req, res) => {
  res.send('API Prisma + Express funcionando!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
