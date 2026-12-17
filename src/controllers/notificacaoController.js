const prisma = require('../lib/prisma');

exports.create = async (req, res) => {
  try {
    const { usuarioId, denunciaId, titulo, mensagem } = req.body;

    if (!titulo || !mensagem) {
      return res.status(400).json({ error: 'titulo e mensagem são obrigatórios.' });
    }

    const notificacao = await prisma.notificacao.create({
      data: {
        usuarioId: usuarioId ? Number(usuarioId) : req.user.id,
        denunciaId: denunciaId ? Number(denunciaId) : null,
        titulo,
        mensagem,
        lida: false
      }
    });

    return res.status(201).json(notificacao);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao criar notificação.' });
  }
};

exports.findAll = async (req, res) => {
  try {
    const notificacoes = await prisma.notificacao.findMany({
      include: {
        usuario: { select: { id: true, nome: true, email: true } },
        denuncia: { select: { id: true, descricao: true, status: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
    return res.status(200).json(notificacoes);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao listar notificações.' });
  }
};

exports.findById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const notificacao = await prisma.notificacao.findUnique({ where: { id } });
    if (!notificacao) return res.status(404).json({ error: 'Notificação não encontrada.' });

    return res.status(200).json(notificacao);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar notificação.' });
  }
};

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const { titulo, mensagem, lida } = req.body;

    const existente = await prisma.notificacao.findUnique({ where: { id } });
    if (!existente) return res.status(404).json({ error: 'Notificação não encontrada.' });

    const atualizada = await prisma.notificacao.update({
      where: { id },
      data: {
        titulo: titulo ?? existente.titulo,
        mensagem: mensagem ?? existente.mensagem,
        lida: lida !== undefined ? Boolean(lida) : existente.lida
      }
    });

    return res.status(200).json(atualizada);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar notificação.' });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const existente = await prisma.notificacao.findUnique({ where: { id } });
    if (!existente) return res.status(404).json({ error: 'Notificação não encontrada.' });

    await prisma.notificacao.delete({ where: { id } });
    return res.status(200).json({ message: 'Notificação excluída com sucesso.' });
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao excluir notificação.' });
  }
};