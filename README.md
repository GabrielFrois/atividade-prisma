# Atividade Prisma ORM - Desenvolvimento Web III

Este repositório contém a resolução da atividade prática proposta na disciplina **Desenvolvimento Web III**, com foco na utilização do **Prisma ORM** com um banco de dados PostgreSQL.

## Objetivos

1. Modelar o banco de dados com Prisma (incluindo relacionamentos).
2. Implementar operações CRUD com Express para as entidades:
   - Pessoa
   - Carro
3. Criar a associação entre pessoas e carros.
4. Construir um FrontEnd que consuma a API.

---

## Tecnologias Utilizadas

- Node.js
- Express
- Prisma ORM
- PostgreSQL
- HTML, CSS, JavaScript (Vanilla)

---

## Como Executar

### 1. Clonar o repositório

```bash
git clone https://github.com/GabrielFrois/atividade-prisma.git
cd atividade-prisma
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar o banco de dados

- Criar um banco PostgreSQL
- Atualizar a string de conexão no arquivo .env

### 4. Rodar as migrações

```bash
npx prisma migrate dev --name init
```

### 5. Iniciar o servidor

```bash
npm run dev
```
