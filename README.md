# Alerta Aedes — API REST (Back-end)

## 1. Projeto e Instituição Parceira
- **Projeto:** Sistema de Mapeamento e Alerta de Focos de Dengue (Alerta Aedes)
- **Instituição Parceira:** Prefeitura Municipal / Serviço de Saúde (SESP) de São Miguel do Tocantins - TO
- **Descrição:** API REST desenvolvida para a disciplina de Programação para Web II (TADS - UNITINS, 4º Período). O sistema conecta moradores e agentes de endemias para o registro georreferenciado de focos do *Aedes aegypti*, gestão de microáreas, registro de visitas técnicas e envio de notificações.

---

## 2. Integrantes da Equipe e Responsabilidade pelos CRUDs
| Integrante (Nome Completo) | CRUD Responsável | Rota Base |
| :--- | :--- | :--- |
| **Robson da Silva Ferreira** | Microáreas | `/microareas` |
| **Allice Rhandara Araújo Oliveira** | Categorias de Foco | `/categorias` |
| **Janio Wesley Lopes Calixto** | Denúncias | `/denuncias` |
| **Ryan De Sousa Santos** | Visitas Técnicas | `/visitas` |
| **Valério Oliveira Lima Júnior** | Notificações | `/notificacoes` |

---

## 3. Tecnologias Utilizadas
- **Node.js:** v26.13.1
- **Express:** Framework para criação da API REST
- **Prisma ORM (v6):** Mapeamento objeto-relacional e migrations
- **SQLite:** Banco de dados relacional
- **JWT (jsonwebtoken) & bcryptjs:** Autenticação e criptografia de senhas
- **dotenv & cors:** Variáveis de ambiente e liberação de requisições

---

## 4. Passo a Passo de Instalação e Execução

1. **Clonar o repositório:**
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd alerta-aedes-api