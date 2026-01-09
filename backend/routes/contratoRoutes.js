const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  obtenerContratos,
  obtenerContrato,
  crearContrato,
  actualizarContrato
} = require('../controllers/contratoController');
const { authenticate } = require('../middleware/auth');

/**
 * @swagger
 * /api/contratos:
 *   get:
 *     summary: Listar contratos
 *     tags: [Contratos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: evento_id
 *         schema:
 *           type: integer
 *         description: Filtrar por ID de evento
 *       - in: query
 *         name: proveedor_id
 *         schema:
 *           type: integer
 *         description: Filtrar por ID de proveedor
 *       - in: query
 *         name: estado
 *         schema:
 *           type: string
 *           enum: [firmado, en_proceso, completado, cancelado]
 *         description: Filtrar por estado
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Número de página
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Cantidad de resultados por página
 *     responses:
 *       200:
 *         description: Lista de contratos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 contratos:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Contrato'
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *       401:
 *         description: No autenticado
 */
router.get('/', authenticate, obtenerContratos);

/**
 * @swagger
 * /api/contratos/{id}:
 *   get:
 *     summary: Obtener un contrato por ID
 *     tags: [Contratos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del contrato
 *     responses:
 *       200:
 *         description: Detalles del contrato
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Contrato'
 *                 - type: object
 *                   properties:
 *                     evento:
 *                       $ref: '#/components/schemas/Evento'
 *                     proveedor:
 *                       $ref: '#/components/schemas/Proveedor'
 *       404:
 *         description: Contrato no encontrado
 *       401:
 *         description: No autenticado
 */
router.get('/:id', authenticate, obtenerContrato);

/**
 * @swagger
 * /api/contratos:
 *   post:
 *     summary: Crear un nuevo contrato
 *     tags: [Contratos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - evento_id
 *               - proveedor_id
 *               - fecha_inicio_servicio
 *               - fecha_fin_servicio
 *               - monto_total
 *             properties:
 *               evento_id:
 *                 type: integer
 *                 example: 1
 *               proveedor_id:
 *                 type: integer
 *                 example: 1
 *               cotizacion_id:
 *                 type: integer
 *                 description: ID de la cotización aceptada (opcional)
 *                 example: 1
 *               fecha_inicio_servicio:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-06-15T08:00:00Z"
 *               fecha_fin_servicio:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-06-16T02:00:00Z"
 *               monto_total:
 *                 type: number
 *                 format: decimal
 *                 description: Si se proporciona cotizacion_id, este campo es opcional
 *                 example: 11100.00
 *               condiciones_pago:
 *                 type: string
 *                 example: "50% anticipo, 50% al finalizar el evento"
 *               notas:
 *                 type: string
 *                 example: "Requiere seguro de responsabilidad civil"
 *     responses:
 *       201:
 *         description: Contrato creado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Contrato'
 *                 - type: object
 *                   properties:
 *                     evento:
 *                       $ref: '#/components/schemas/Evento'
 *                     proveedor:
 *                       $ref: '#/components/schemas/Proveedor'
 *       400:
 *         description: Error de validación
 *       404:
 *         description: Evento o proveedor no encontrado
 *       401:
 *         description: No autenticado
 */
router.post('/', [
  authenticate,
  body('evento_id').isInt().withMessage('ID de evento inválido'),
  body('proveedor_id').isInt().withMessage('ID de proveedor inválido'),
  body('fecha_inicio_servicio').isISO8601().withMessage('Fecha de inicio de servicio inválida'),
  body('fecha_fin_servicio').isISO8601().withMessage('Fecha de fin de servicio inválida'),
  body('monto_total').isFloat({ min: 0 }).withMessage('El monto total debe ser mayor o igual a 0')
], crearContrato);

/**
 * @swagger
 * /api/contratos/{id}:
 *   put:
 *     summary: Actualizar un contrato
 *     tags: [Contratos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del contrato
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Contrato'
 *     responses:
 *       200:
 *         description: Contrato actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Contrato'
 *                 - type: object
 *                   properties:
 *                     evento:
 *                       $ref: '#/components/schemas/Evento'
 *                     proveedor:
 *                       $ref: '#/components/schemas/Proveedor'
 *       404:
 *         description: Contrato no encontrado
 *       400:
 *         description: Error de validación
 *       401:
 *         description: No autenticado
 */
router.put('/:id', authenticate, actualizarContrato);

module.exports = router;
