const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../resources/swagger.json');
const userRoutes = require('./routes/userRoutes');
const caixaRoutes = require('./routes/caixaRoutes');
const sangriaRoutes = require('./routes/sangriaRoutes');
const fechamentoRoutes = require('./routes/fechamentoRoutes');

const app = express();
app.use(express.json());

// Rotas principais
app.use('/api/users', userRoutes);
app.use('/api/caixa', caixaRoutes);
app.use('/api/sangria', sangriaRoutes);
app.use('/api/fechamento', fechamentoRoutes);

// Swagger
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => {
  res.send('API Controle de Caixa - Bomboniere');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
