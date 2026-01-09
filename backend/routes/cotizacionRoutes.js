const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  obtenerCotizaciones,
  obtenerCotizacion,
  crearCotizacion,
  actualizarCotizacion,
  aceptarCotizacion
} = require('../controllers/cotizacionController');
const { authenticate } = require('../middleware/auth');

/**
 * @swagger
 * /api/cotizaciones:
 *   get:
 *     summary: Listar cotizaciones
 *     tags: [Cotizaciones]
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
 *           enum: [pendiente, enviada, aceptada, rechazada, vencida]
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
 *         description: Lista de cotizaciones
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 cotizaciones:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Cotizacion'
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *       401:
 *         description: No autenticado
 */
router.get('/', authenticate, obtenerCotizaciones);

/**
 * @swagger
 * /api/cotizaciones/{id}:
 *   get:
 *     summary: Obtener una cotización por ID (con items)
 *     tags: [Cotizaciones]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la cotización
 *     responses:
 *       200:
 *         description: Detalles de la cotización con items
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Cotizacion'
 *                 - type: object
 *                   properties:
 *                     items:
 *                       type: array
 *                       items:
 *                         allOf:
 *                           - $ref: '#/components/schemas/ItemCotizacion'
 *                           - type: object
 *                             properties:
 *                               servicio:
 *                                 $ref: '#/components/schemas/ServicioTecnico'
 *       404:
 *         description: Cotización no encontrada
 *       401:
 *         description: No autenticado
 */
router.get('/:id', authenticate, obtenerCotizacion);

/**
 * @swagger
 * /api/cotizaciones:
 *   post:
 *     summary: Crear una nueva cotización
 *     tags: [Cotizaciones]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CotizacionRequest'
 *           example:
 *             evento_id: 1
 *             proveedor_id: 1
 *             fecha_vencimiento: "2024-06-10T23:59:59Z"
 *             notas: "Incluye instalación y desmontaje"
 *             items:
 *               - servicio_tecnico_id: 1
 *                 cantidad: 2
 *                 precio_unitario: 500.00
 *                 descripcion: "Sistema de sonido profesional"
 *               - servicio_tecnico_id: 2
 *                 cantidad: 4
 *                 precio_unitario: 300.00
 *                 descripcion: "Iluminación LED"
 *     responses:
 *       201:
 *         description: Cotización creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Cotizacion'
 *                 - type: object
 *                   properties:
 *                     items:
 *                       type: array
 *                       items:
 *                         allOf:
 *                           - $ref: '#/components/schemas/ItemCotizacion'
 *                           - type: object
 *                             properties:
 *                               servicio:
 *                                 $ref: '#/components/schemas/ServicioTecnico'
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
  body('items').isArray({ min: 1 }).withMessage('Debe incluir al menos un item'),
  body('items.*.servicio_tecnico_id').isInt().withMessage('ID de servicio técnico inválido'),
  body('items.*.cantidad').isFloat({ min: 0.01 }).withMessage('La cantidad debe ser mayor a 0'),
  body('items.*.precio_unitario').isFloat({ min: 0 }).withMessage('El precio unitario debe ser mayor o igual a 0')
], crearCotizacion);

/**
 * @swagger
 * /api/cotizaciones/{id}:
 *   put:
 *     summary: Actualizar una cotización
 *     tags: [Cotizaciones]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la cotización
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Cotizacion'
 *     responses:
 *       200:
 *         description: Cotización actualizada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cotizacion'
 *       404:
 *         description: Cotización no encontrada
 *       400:
 *         description: Error de validación
 *       401:
 *         description: No autenticado
 */
router.put('/:id', authenticate, actualizarCotizacion);

/**
 * @swagger
 * /api/cotizaciones/{id}/aceptar:
 *   patch:
 *     summary: Aceptar una cotización
 *     tags: [Cotizaciones]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la cotización
 *     responses:
 *       200:
 *         description: Cotización aceptada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Cotización aceptada exitosamente
 *                 cotizacion:
 *                   $ref: '#/components/schemas/Cotizacion'
 *       400:
 *         description: La cotización no puede ser aceptada en su estado actual
 *       404:
 *         description: Cotización no encontrada
 *       401:
 *         description: No autenticado
 */
router.patch('/:id/aceptar', authenticate, aceptarCotizacion);

module.exports = router;
