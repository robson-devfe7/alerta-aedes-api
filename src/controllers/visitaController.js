const prisma = require('../lib/prisma');

exports.create = async (req, res) => {
  try {
    const { denunciaId, relatorio, focoEliminado } = req.body;

    if (!denunciaId || !relatorio) {
      return res.status(400).json({ error: 'denunciaId e relatorio são obrigatórios.' });
    }

    const denuncia = await prisma.denuncia.findUnique({ where: { id: Number(denunciaId) } });
    if (!denuncia) {
      return res.status(404).json({ error: 'Denúncia informada não encontrada.' });
    }

    const visita = await prisma.visitaTecnica.create({
      data: {
        denunciaId: Number(denunciaId),
        agenteId: req.user.id,
        relatorio,
        focoEliminado: Boolean(focoEliminado)
      }
    });

    if (focoEliminado) {
      await prisma.denuncia.update({
        where: { id: Number(denunciaId) },
        data: { status: 'Resolvido' }
      });
    }

    return res.status(201).json(visita);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao registrar visita técnica.' });
  }
};

exports.findAll = async (req, res) => {
  try {
    const visitas = await prisma.visitaTecnica.findMany({
      include: {
        denuncia: true,
        agente: { select: { id: true, nome: true, email: true } }
      },
      orderBy: { dataVisita: 'desc' }
    });
    return res.status(200).json(visitas);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao listar visitas técnicas.' });
  }
};

exports.findById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const visita = await prisma.visitaTecnica.findUnique({
      where: { id },
      include: {
        denuncia: true,
        agente: { select: { id: true, nome: true, email: true } }
      }
    });

    if (!visita) return res.status(404).json({ error: 'Visita técnica não encontrada.' });
    return res.status(200).json(visita);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar visita técnica.' });
  }
};

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const { relatorio, focoEliminado } = req.body;
    if (!relatorio) return res.status(400).json({ error: 'relatorio é obrigatório.' });

    const existente = await prisma.visitaTecnica.findUnique({ where: { id } });
    if (!existente) return res.status(404).json({ error: 'Visita técnica não encontrada.' });

    const atualizada = await prisma.visitaTecnica.update({
      where: { id },
      data: {
        relatorio,
        focoEliminado: focoEliminado !== undefined ? Boolean(focoEliminado) : existente.focoEliminado
      }
    });

    return res.status(200).json(atualizada);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar visita técnica.' });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const existente = await prisma.visitaTecnica.findUnique({ where: { id } });
    if (!existente) return res.status(404).json({ error: 'Visita técnica não encontrada.' });

    await prisma.visitaTecnica.delete({ where: { id } });
    return res.status(200).json({ message: 'Visita técnica excluída com sucesso.' });
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao excluir visita técnica.' });
  }
};