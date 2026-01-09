const express = require('express');
const router = express.Router();
const { obtenerServiciosPublicos } = require('../controllers/servicioTecnicoController');

const authRoutes = require('./authRoutes');
const eventoRoutes = require('./eventoRoutes');
const proveedorRoutes = require('./proveedorRoutes');
const cotizacionRoutes = require('./cotizacionRoutes');
const servicioTecnicoRoutes = require('./servicioTecnicoRoutes');
const contratoRoutes = require('./contratoRoutes');

// Rutas públicas (sin autenticación)
router.get('/public/servicios-tecnicos', obtenerServiciosPublicos);

// Rutas protegidas
router.use('/auth', authRoutes);
router.use('/eventos', eventoRoutes);
router.use('/proveedores', proveedorRoutes);
router.use('/cotizaciones', cotizacionRoutes);
router.use('/servicios-tecnicos', servicioTecnicoRoutes);
router.use('/contratos', contratoRoutes);

module.exports = router;

