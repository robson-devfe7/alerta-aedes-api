require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const microareaRoutes = require('./routes/microareaRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const denunciaRoutes = require('./routes/denunciaRoutes');
const visitaRoutes = require('./routes/visitaRoutes');
const notificacaoRoutes = require('./routes/notificacaoRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API Alerta Aedes está online!' });
});

app.use('/auth', authRoutes);
app.use('/microareas', microareaRoutes);
app.use('/categorias', categoriaRoutes);
app.use('/denuncias', denunciaRoutes);
app.use('/visitas', visitaRoutes);
app.use('/notificacoes', notificacaoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor Alerta Aedes rodando na porta ${PORT}`);
});