const prisma = require('../lib/prisma');

const STATUS_VALIDOS = ['Pendente', 'Em Analise', 'Resolvido'];

exports.create = async (req, res) => {
  try {
    const { descricao, foto, latitude, longitude, endereco, microareaId, categoriaId } = req.body;

    if (!descricao || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ error: 'descricao, latitude e longitude são obrigatórios.' });
    }

    const denuncia = await prisma.denuncia.create({
      data: {
        usuarioId: req.user.id,
        microareaId: microareaId ? Number(microareaId) : null,
        categoriaId: categoriaId ? Number(categoriaId) : null,
        descricao,
        foto: foto || null,
        latitude: Number(latitude),
        longitude: Number(longitude),
        endereco: endereco || null,
        status: 'Pendente'
      }
    });

    return res.status(201).json(denuncia);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao registrar denúncia.' });
  }
};

exports.findAll = async (req, res) => {
  try {
    const denuncias = await prisma.denuncia.findMany({
      include: {
        usuario: { select: { id: true, nome: true, email: true, perfil: true } },
        microarea: true,
        categoria: true
      },
      orderBy: { dataEnvio: 'desc' }
    });
    return res.status(200).json(denuncias);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao listar denúncias.' });
  }
};

exports.findById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const denuncia = await prisma.denuncia.findUnique({
      where: { id },
      include: {
        usuario: { select: { id: true, nome: true, email: true } },
        microarea: true,
        categoria: true,
        visitas: true
      }
    });

    if (!denuncia) return res.status(404).json({ error: 'Denúncia não encontrada.' });
    return res.status(200).json(denuncia);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar denúncia.' });
  }
};

exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const { descricao, foto, latitude, longitude, endereco, status, microareaId, categoriaId } = req.body;

    if (status && !STATUS_VALIDOS.includes(status)) {
      return res.status(400).json({ error: 'status deve ser Pendente, Em Analise ou Resolvido.' });
    }

    const existente = await prisma.denuncia.findUnique({ where: { id } });
    if (!existente) return res.status(404).json({ error: 'Denúncia não encontrada.' });

    const atualizada = await prisma.denuncia.update({
      where: { id },
      data: {
        descricao: descricao ?? existente.descricao,
        foto: foto ?? existente.foto,
        latitude: latitude !== undefined ? Number(latitude) : existente.latitude,
        longitude: longitude !== undefined ? Number(longitude) : existente.longitude,
        endereco: endereco ?? existente.endereco,
        status: status ?? existente.status,
        microareaId: microareaId !== undefined ? Number(microareaId) : existente.microareaId,
        categoriaId: categoriaId !== undefined ? Number(categoriaId) : existente.categoriaId
      }
    });

    return res.status(200).json(atualizada);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar denúncia.' });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    const existente = await prisma.denuncia.findUnique({ where: { id } });
    if (!existente) return res.status(404).json({ error: 'Denúncia não encontrada.' });

    await prisma.denuncia.delete({ where: { id } });
    return res.status(200).json({ message: 'Denúncia excluída com sucesso.' });
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao excluir denúncia.' });
  }
};