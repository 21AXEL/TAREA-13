import express from 'express';
import {
  obtenerClientes,
  crearCliente,
  obtenerClientePorId,
  actualizarCliente,
  eliminarCliente,
  obtenerTrabajosCliente,
  agregarTrabajoCliente,
  eliminarTrabajoCliente,
} from '../controllers/clienteController.js';
import verificaToken from '../middleware/verificaToken.js';

const router = express.Router();
router.use(verificaToken);

/**
 * @swagger
 * tags:
 *   name: Clientes
 *   description: Endpoints para gestión de clientes y sus trabajos
 */

/**
 * @swagger
 * /api/clientes:
 *   get:
 *     summary: Obtener todos los clientes
 *     tags: [Clientes]
 *     security: [ { bearerAuth: [] } ]
 *     responses:
 *       200:
 *         description: Lista de clientes
 */
router.get('/', obtenerClientes);

export default router;
