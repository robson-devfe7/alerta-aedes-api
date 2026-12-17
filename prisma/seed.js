const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const senhaHash = await bcrypt.hash('123456', 10);

  const microarea = await prisma.microarea.create({
    data: {
      nome: 'Microárea 01 - Centro',
      bairroPrincipal: 'Centro',
      descricaoLimites: 'Da Av. Santos Dumont até a Rua Rui Barbosa'
    }
  });

  const categoria = await prisma.categoriaFoco.upsert({
    where: { nome: 'Água Parada em Pneus' },
    update: {},
    create: {
      nome: 'Água Parada em Pneus',
      descricao: 'Pneus velhos expostos à chuva acumulando água',
      nivelRisco: 'Alto'
    }
  });

  const agente = await prisma.usuario.upsert({
    where: { email: 'agente@alertaaedes.com' },
    update: {},
    create: {
      nome: 'Agente Teste',
      email: 'agente@alertaaedes.com',
      senha: senhaHash,
      perfil: 'agente',
      microareaId: microarea.id
    }
  });

  const morador = await prisma.usuario.upsert({
    where: { email: 'morador@alertaaedes.com' },
    update: {},
    create: {
      nome: 'Morador Teste',
      email: 'morador@alertaaedes.com',
      senha: senhaHash,
      perfil: 'morador',
      microareaId: microarea.id
    }
  });

  console.log('Seed executado com sucesso:', {
    microarea: microarea.nome,
    categoria: categoria.nome,
    agente: agente.email,
    morador: morador.email
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });