import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// GET all todos
router.get('/', async (req, res) => {
  const todos = await prisma.todo.findMany({
    orderBy: { createdAt: 'desc' },
  });
  res.json(todos);
});

// POST create a todo
router.post('/', async (req, res) => {
  const { title, dueDate } = req.body;
  const newTodo = await prisma.todo.create({
    data: {
      title,
      dueDate: dueDate ? new Date(dueDate) : null,
    },
  });
  res.json(newTodo);
});

// PUT update todo
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, completed, dueDate } = req.body;

  const updated = await prisma.todo.update({
    where: { id: Number(id) },
    data: {
      title,
      completed,
      dueDate: dueDate ? new Date(dueDate) : null,
    },
  });
  res.json(updated);
});

// DELETE
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  await prisma.todo.delete({
    where: { id: Number(id) },
  });
  res.status(204).send();
});

export default router;
