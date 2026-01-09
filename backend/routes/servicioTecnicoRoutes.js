const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  obtenerServicios,
  obtenerServiciosPublicos,
  obtenerServicio,
  crearServicio,
  actualizarServicio,
  eliminarServicio
} = require('../controllers/servicioTecnicoController');
const { authenticate } = require('../middleware/auth');

/**
 * @swagger
 * /api/public/servicios-tecnicos:
 *   get:
 *     summary: Listar servicios técnicos públicos (sin autenticación)
 *     tags: [Público]
 *     parameters:
 *       - in: query
 *         name: categoria
 *         schema:
 *           type: string
 *           enum: [sonido, iluminacion, pantallas, energia, personal_tecnico, equipamiento, otro]
 *         description: Filtrar por categoría
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *         description: Cantidad de resultados
 *     responses:
 *       200:
 *         description: Lista de servicios técnicos activos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 servicios:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/ServicioTecnico'
 *                 total:
 *                   type: integer
 */
router.get('/public', obtenerServiciosPublicos);

/**
 * @swagger
 * /api/servicios-tecnicos:
 *   get:
 *     summary: Listar servicios técnicos
 *     tags: [Servicios Técnicos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: categoria
 *         schema:
 *           type: string
 *           enum: [sonido, iluminacion, pantallas, energia, personal_tecnico, equipamiento, otro]
 *         description: Filtrar por categoría
 *       - in: query
 *         name: activo
 *         schema:
 *           type: boolean
 *         description: Filtrar por estado activo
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
 *         description: Lista de servicios técnicos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 servicios:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/ServicioTecnico'
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *       401:
 *         description: No autenticado
 */
router.get('/', authenticate, obtenerServicios);

/**
 * @swagger
 * /api/servicios-tecnicos/{id}:
 *   get:
 *     summary: Obtener un servicio técnico por ID
 *     tags: [Servicios Técnicos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio técnico
 *     responses:
 *       200:
 *         description: Detalles del servicio técnico
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServicioTecnico'
 *       404:
 *         description: Servicio técnico no encontrado
 *       401:
 *         description: No autenticado
 */
router.get('/:id', authenticate, obtenerServicio);

/**
 * @swagger
 * /api/servicios-tecnicos:
 *   post:
 *     summary: Crear un nuevo servicio técnico
 *     tags: [Servicios Técnicos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ServicioTecnico'
 *     responses:
 *       201:
 *         description: Servicio técnico creado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServicioTecnico'
 *       400:
 *         description: Error de validación
 *       401:
 *         description: No autenticado
 */
router.post('/', [
  authenticate,
  body('nombre').trim().notEmpty().withMessage('El nombre del servicio es requerido'),
  body('categoria').isIn(['sonido', 'iluminacion', 'pantallas', 'energia', 'personal_tecnico', 'equipamiento', 'otro']).withMessage('Categoría inválida'),
  body('unidad_medida').isIn(['horas', 'dias', 'unidad', 'metros', 'kilovatios', 'personas']).withMessage('Unidad de medida inválida')
], crearServicio);

/**
 * @swagger
 * /api/servicios-tecnicos/{id}:
 *   put:
 *     summary: Actualizar un servicio técnico
 *     tags: [Servicios Técnicos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio técnico
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ServicioTecnico'
 *     responses:
 *       200:
 *         description: Servicio técnico actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServicioTecnico'
 *       404:
 *         description: Servicio técnico no encontrado
 *       400:
 *         description: Error de validación
 *       401:
 *         description: No autenticado
 *   delete:
 *     summary: Desactivar un servicio técnico
 *     tags: [Servicios Técnicos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio técnico
 *     responses:
 *       200:
 *         description: Servicio técnico desactivado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Servicio técnico desactivado exitosamente
 *       404:
 *         description: Servicio técnico no encontrado
 *       401:
 *         description: No autenticado
 */
router.put('/:id', authenticate, actualizarServicio);
router.delete('/:id', authenticate, eliminarServicio);

module.exports = router;
