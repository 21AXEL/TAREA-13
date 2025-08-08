import express from 'express';
import dotenv from 'dotenv';
import { swaggerUi, swaggerSpec } from './config/swagger.js';
import clienteRoutes from './routes/clienteRoutes.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/clientes', clienteRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});