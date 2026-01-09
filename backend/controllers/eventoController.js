const { Evento, Usuario } = require('../models');
const { validationResult } = require('express-validator');
const { Op } = require('sequelize');

exports.obtenerEventos = async (req, res) => {
  try {
    const { estado, tipo_evento, fecha_inicio, fecha_fin, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (estado) where.estado = estado;
    if (tipo_evento) where.tipo_evento = tipo_evento;
    if (fecha_inicio) where.fecha_inicio = { [Op.gte]: fecha_inicio };
    if (fecha_fin) where.fecha_fin = { [Op.lte]: fecha_fin };

    const eventos = await Evento.findAndCountAll({
      where,
      include: [{
        model: Usuario,
        as: 'usuario',
        attributes: ['id', 'nombre', 'email']
      }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['fecha_inicio', 'DESC']]
    });

    res.json({
      eventos: eventos.rows,
      total: eventos.count,
      page: parseInt(page),
      totalPages: Math.ceil(eventos.count / limit)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener eventos' });
  }
};

exports.obtenerEvento = async (req, res) => {
  try {
    const evento = await Evento.findByPk(req.params.id, {
      include: [{
        model: Usuario,
        as: 'usuario',
        attributes: ['id', 'nombre', 'email']
      }]
    });

    if (!evento) {
      return res.status(404).json({ error: 'Evento no encontrado' });
    }

    res.json(evento);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener evento' });
  }
};

exports.crearEvento = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const evento = await Evento.create({
      ...req.body,
      usuario_id: req.usuario.id
    });

    const eventoCompleto = await Evento.findByPk(evento.id, {
      include: [{
        model: Usuario,
        as: 'usuario',
        attributes: ['id', 'nombre', 'email']
      }]
    });

    res.status(201).json(eventoCompleto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear evento' });
  }
};

exports.actualizarEvento = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const evento = await Evento.findByPk(req.params.id);
    if (!evento) {
      return res.status(404).json({ error: 'Evento no encontrado' });
    }

    await evento.update(req.body);

    const eventoActualizado = await Evento.findByPk(evento.id, {
      include: [{
        model: Usuario,
        as: 'usuario',
        attributes: ['id', 'nombre', 'email']
      }]
    });

    res.json(eventoActualizado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar evento' });
  }
};

exports.eliminarEvento = async (req, res) => {
  try {
    const evento = await Evento.findByPk(req.params.id);
    if (!evento) {
      return res.status(404).json({ error: 'Evento no encontrado' });
    }

    await evento.destroy();
    res.json({ message: 'Evento eliminado exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar evento' });
  }
};

