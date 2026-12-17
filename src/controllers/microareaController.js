const prisma = require('../lib/prisma');

exports.create = async (req, res) => {
  try {
    const { nome, bairroPrincipal, descricaoLimites } = req.body;

    if (!nome || !bairroPrincipal) {
      return res.status(400).json({ error: 'nome e bairroPrincipal são obrigatórios.' });
    }

    const microarea = await prisma.microarea.create({
      data: { nome, bairroPrincipal, descricaoLimites: descricaoLimites || null }
    });

    return res.status(201).json(microarea);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao criar microárea.' });
  }
};

exports.findAll = async (req, res) => {
  try {
    const microareas = await prisma.microarea.findMany({
      include: { _count: { select: { usuarios: true, denuncias: true } } },
      orderBy: { id: 'asc' }
    });
    return res.status(200).json(microareas);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao listar microáreas.' });
  }
};

exports.findById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const microarea = await prisma.microarea.findUnique({
      where: { id },
      include: { denuncias: true }
    });

    if (!microarea) return res.status(404).json({ error: 'Microárea não encontrada.' });
    return res.status(200).json(microarea);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar microárea.' });
  }
};

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const { nome, bairroPrincipal, descricaoLimites } = req.body;
    if (!nome || !bairroPrincipal) {
      return res.status(400).json({ error: 'nome e bairroPrincipal são obrigatórios.' });
    }

    const existente = await prisma.microarea.findUnique({ where: { id } });
    if (!existente) return res.status(404).json({ error: 'Microárea não encontrada.' });

    const atualizada = await prisma.microarea.update({
      where: { id },
      data: { nome, bairroPrincipal, descricaoLimites: descricaoLimites ?? existente.descricaoLimites }
    });

    return res.status(200).json(atualizada);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar microárea.' });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const existente = await prisma.microarea.findUnique({ where: { id } });
    if (!existente) return res.status(404).json({ error: 'Microárea não encontrada.' });

    await prisma.microarea.delete({ where: { id } });
    return res.status(200).json({ message: 'Microárea excluída com sucesso.' });
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao excluir microárea.' });
  }
};