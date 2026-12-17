const prisma = require('../lib/prisma');

const NIVEIS_VALIDOS = ['Baixo', 'Medio', 'Alto'];

exports.create = async (req, res) => {
  try {
    const { nome, descricao, nivelRisco } = req.body;

    if (!nome) {
      return res.status(400).json({ error: 'nome é obrigatório.' });
    }

    if (nivelRisco && !NIVEIS_VALIDOS.includes(nivelRisco)) {
      return res.status(400).json({ error: 'nivelRisco deve ser Baixo, Medio ou Alto.' });
    }

    const existente = await prisma.categoriaFoco.findUnique({ where: { nome } });
    if (existente) {
      return res.status(400).json({ error: 'Já existe uma categoria com esse nome.' });
    }

    const categoria = await prisma.categoriaFoco.create({
      data: { nome, descricao: descricao || null, nivelRisco: nivelRisco || 'Medio' }
    });

    return res.status(201).json(categoria);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao criar categoria de foco.' });
  }
};

exports.findAll = async (req, res) => {
  try {
    const categorias = await prisma.categoriaFoco.findMany({ orderBy: { id: 'asc' } });
    return res.status(200).json(categorias);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao listar categorias.' });
  }
};

exports.findById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const categoria = await prisma.categoriaFoco.findUnique({ where: { id } });
    if (!categoria) return res.status(404).json({ error: 'Categoria não encontrada.' });

    return res.status(200).json(categoria);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar categoria.' });
  }
};

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const { nome, descricao, nivelRisco } = req.body;
    if (!nome) return res.status(400).json({ error: 'nome é obrigatório.' });

    if (nivelRisco && !NIVEIS_VALIDOS.includes(nivelRisco)) {
      return res.status(400).json({ error: 'nivelRisco deve ser Baixo, Medio ou Alto.' });
    }

    const existente = await prisma.categoriaFoco.findUnique({ where: { id } });
    if (!existente) return res.status(404).json({ error: 'Categoria não encontrada.' });

    const atualizada = await prisma.categoriaFoco.update({
      where: { id },
      data: {
        nome,
        descricao: descricao ?? existente.descricao,
        nivelRisco: nivelRisco || existente.nivelRisco
      }
    });

    return res.status(200).json(atualizada);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar categoria.' });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const existente = await prisma.categoriaFoco.findUnique({ where: { id } });
    if (!existente) return res.status(404).json({ error: 'Categoria não encontrada.' });

    await prisma.categoriaFoco.delete({ where: { id } });
    return res.status(200).json({ message: 'Categoria excluída com sucesso.' });
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao excluir categoria.' });
  }
};