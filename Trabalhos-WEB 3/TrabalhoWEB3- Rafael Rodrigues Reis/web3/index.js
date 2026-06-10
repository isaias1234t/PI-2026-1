require('dotenv').config(); // Carrega variáveis do .env antes de qualquer outra coisa

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json'); // Indicar o nome do arquivo

const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client'); // Primeira novidade, importa o prisma

const app = express();
const port = 3001;
app.use(cors());
app.use(express.json());

const prisma = new PrismaClient(); // 2. Instancia o nosso "Cliente Prisma"

// O Cardápio continua aqui, Por enquanto ele é regra, não dado salvo
const cardapio = [
  { item: 'Macarronada', preco: 35.00 },
  { item: 'Salada Ceasar', preco: 28.00 },
  { item: 'Suco de Laranja', preco: 10.00 }
];

// Antes das rotas
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => {
  res.send('A Cozinha do restaurante DSM está aberta! Use /menu ou /pedidos.');
});

// Como ir ao banco na nuvem demora um pouco, nosso "java" vai ter que esperar (await)


// =======================================================
// 1. GET: Rota que busca todos os pedidos
// =======================================================
app.get('/pedidos', async (req, res) => {
  const todosOsPedidos = await prisma.pedido.findMany();
  res.json(todosOsPedidos);
});


// =======================================================
// 2. POST: Rota que cadastra um pedido
// =======================================================
app.post('/pedidos', async (req, res) => {
  const { prato } = req.body;

  if (!prato || prato.trim() === "") {
    return res.status(400).json({ erro: "O nome do prato é obrigatório!" });
  }

  const pratoExisteNoMenu = cardapio.some(produto =>
    produto.item.toLowerCase() === prato.toLowerCase()
  );

  if (!pratoExisteNoMenu) {
    return res.status(400).json({
      erro: `A cozinha não possui '${prato}' no cardápio.`
    });
  }

  const novoPedido = await prisma.pedido.create({
    data: {
      prato: prato,
      status: "preparando"
    }
  });

  res.status(201).json(novoPedido);
});


// =======================================================
// 3. GET /menu - continua igual, ele ainda esta em memória
// =======================================================
app.get('/menu', (req, res) => {
  res.json(cardapio);
});



// =======================================================
// 4. GET POR ID: Rota que busca um pedido especifico
// =======================================================
app.get('/pedidos/:id', async (req, res) => {
  const { id } = req.params; // Mongo usa string

  try {
    const pedido = await prisma.pedido.findUnique({
      where: { id }
    });

    if (!pedido) {
      return res.status(404).json({ erro: 'Pedido não encontrado na cozinha.' });
    }

    res.json(pedido);
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar pedido.' });
  }
});


// =======================================================
// 5. PUT: Atualizar um pedido (Apenas mudança de status)
// =======================================================
app.put('/pedidos/:id', async (req, res) => {
  const { id } = req.params; // Mongo usa string

  const { status } = req.body;

  if (!status || status.trim() === "") {
    return res.status(400).json({
      erro: 'O novo status é obrigatório para atualização.'
    });
  }

  try {
    const pedidoAtualizado = await prisma.pedido.update({
      where: { id },
      data: {
        status: status
      }
    });

    res.json(pedidoAtualizado);
  } catch (error) {
    res.status(404).json({
      erro: 'Pedido não encontrado para atualização.'
    });
  }
});


// =======================================================
// 6. DELETE: Cancelar/Excluir um pedido do sistema
// =======================================================
app.delete('/pedidos/:id', async (req, res) => {
  const { id } = req.params; // Mongo usa string

  try {
    await prisma.pedido.delete({
      where: { id }
    });

    // Código 204 significa "No Content". A ação deu certo e não há o que devolver na tela.
    res.status(204).send();

  } catch (error) {
    res.status(404).json({
      erro: 'Pedido não encontrado para exclusão.'
    });
  }
});


// =======================================================
// 7. GET /pedidos/status/:status
// =======================================================
app.get('/pedidos/status/:status', async (req, res) => {
  const { status } = req.params;

  try {
    const pedidosFiltrados = await prisma.pedido.findMany({
      where: {
        status: status
      }
    });

    if (pedidosFiltrados.length === 0) {
      return res.status(404).json({
        mensagem: `Nenhum pedido com o status '${status}' encontrado.`
      });
    }

    res.json(pedidosFiltrados);

  } catch (error) {
    res.status(500).json({
      erro: 'Erro ao buscar pedidos por status.'
    });
  }
});

// O CORS já foi registrado no início do arquivo para todas as rotas.

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});