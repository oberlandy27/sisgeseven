const { ServicioTecnico } = require('../models');
const { validationResult } = require('express-validator');

exports.obtenerServicios = async (req, res) => {
  try {
    const { categoria, activo, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (categoria) where.categoria = categoria;
    if (activo !== undefined) where.activo = activo === 'true';

    const servicios = await ServicioTecnico.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['categoria', 'ASC'], ['nombre', 'ASC']]
    });

    res.json({
      servicios: servicios.rows,
      total: servicios.count,
      page: parseInt(page),
      totalPages: Math.ceil(servicios.count / limit)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener servicios técnicos' });
  }
};

// Endpoint público - solo servicios activos
exports.obtenerServiciosPublicos = async (req, res) => {
  try {
    const { categoria, limit = 50 } = req.query;

    const where = { activo: true };
    if (categoria) where.categoria = categoria;

    const servicios = await ServicioTecnico.findAll({
      where,
      limit: parseInt(limit),
      order: [['categoria', 'ASC'], ['nombre', 'ASC']]
    });

    res.json({
      servicios,
      total: servicios.length
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener servicios técnicos' });
  }
};

exports.obtenerServicio = async (req, res) => {
  try {
    const servicio = await ServicioTecnico.findByPk(req.params.id);
    if (!servicio) {
      return res.status(404).json({ error: 'Servicio técnico no encontrado' });
    }
    res.json(servicio);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener servicio técnico' });
  }
};

exports.crearServicio = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const servicio = await ServicioTecnico.create(req.body);
    res.status(201).json(servicio);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear servicio técnico' });
  }
};

exports.actualizarServicio = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const servicio = await ServicioTecnico.findByPk(req.params.id);
    if (!servicio) {
      return res.status(404).json({ error: 'Servicio técnico no encontrado' });
    }

    await servicio.update(req.body);
    res.json(servicio);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar servicio técnico' });
  }
};

exports.eliminarServicio = async (req, res) => {
  try {
    const servicio = await ServicioTecnico.findByPk(req.params.id);
    if (!servicio) {
      return res.status(404).json({ error: 'Servicio técnico no encontrado' });
    }

    await servicio.update({ activo: false });
    res.json({ message: 'Servicio técnico desactivado exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar servicio técnico' });
  }
};

