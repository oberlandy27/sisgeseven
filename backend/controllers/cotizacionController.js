const { Cotizacion, Evento, Proveedor, ItemCotizacion, ServicioTecnico } = require('../models');
const { validationResult } = require('express-validator');
const { Op } = require('sequelize');

const generarNumeroCotizacion = () => {
  const fecha = new Date();
  const año = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `COT-${año}${mes}${dia}-${random}`;
};

exports.obtenerCotizaciones = async (req, res) => {
  try {
    const { evento_id, proveedor_id, estado, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (evento_id) where.evento_id = evento_id;
    if (proveedor_id) where.proveedor_id = proveedor_id;
    if (estado) where.estado = estado;

    const cotizaciones = await Cotizacion.findAndCountAll({
      where,
      include: [
        {
          model: Evento,
          as: 'evento',
          attributes: ['id', 'nombre', 'fecha_inicio', 'fecha_fin', 'ubicacion']
        },
        {
          model: Proveedor,
          as: 'proveedor',
          attributes: ['id', 'nombre_empresa', 'contacto_nombre', 'email', 'telefono']
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['fecha_emision', 'DESC']]
    });

    res.json({
      cotizaciones: cotizaciones.rows,
      total: cotizaciones.count,
      page: parseInt(page),
      totalPages: Math.ceil(cotizaciones.count / limit)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener cotizaciones' });
  }
};

exports.obtenerCotizacion = async (req, res) => {
  try {
    const cotizacion = await Cotizacion.findByPk(req.params.id, {
      include: [
        {
          model: Evento,
          as: 'evento'
        },
        {
          model: Proveedor,
          as: 'proveedor'
        },
        {
          model: ItemCotizacion,
          as: 'items',
          include: [{
            model: ServicioTecnico,
            as: 'servicio'
          }]
        }
      ]
    });

    if (!cotizacion) {
      return res.status(404).json({ error: 'Cotización no encontrada' });
    }

    res.json(cotizacion);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener cotización' });
  }
};

exports.crearCotizacion = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { evento_id, proveedor_id, items, fecha_vencimiento, notas } = req.body;

    // Verificar que el evento y proveedor existan
    const evento = await Evento.findByPk(evento_id);
    const proveedor = await Proveedor.findByPk(proveedor_id);

    if (!evento) {
      return res.status(404).json({ error: 'Evento no encontrado' });
    }
    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }

    // Calcular totales
    let subtotal = 0;
    for (const item of items) {
      const servicio = await ServicioTecnico.findByPk(item.servicio_tecnico_id);
      if (!servicio) {
        return res.status(404).json({ error: `Servicio técnico ${item.servicio_tecnico_id} no encontrado` });
      }
      subtotal += parseFloat(item.cantidad) * parseFloat(item.precio_unitario);
    }

    const impuestos = subtotal * 0.16; // IVA 16%
    const total = subtotal + impuestos;

    // Crear cotización
    const cotizacion = await Cotizacion.create({
      numero_cotizacion: generarNumeroCotizacion(),
      evento_id,
      proveedor_id,
      fecha_vencimiento,
      subtotal,
      impuestos,
      total,
      notas,
      estado: 'pendiente'
    });

    // Crear items
    const itemsCreados = await Promise.all(
      items.map(item =>
        ItemCotizacion.create({
          ...item,
          cotizacion_id: cotizacion.id
        })
      )
    );

    const cotizacionCompleta = await Cotizacion.findByPk(cotizacion.id, {
      include: [
        {
          model: Evento,
          as: 'evento'
        },
        {
          model: Proveedor,
          as: 'proveedor'
        },
        {
          model: ItemCotizacion,
          as: 'items',
          include: [{
            model: ServicioTecnico,
            as: 'servicio'
          }]
        }
      ]
    });

    res.status(201).json(cotizacionCompleta);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear cotización' });
  }
};

exports.actualizarCotizacion = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const cotizacion = await Cotizacion.findByPk(req.params.id);
    if (!cotizacion) {
      return res.status(404).json({ error: 'Cotización no encontrada' });
    }

    await cotizacion.update(req.body);

    const cotizacionActualizada = await Cotizacion.findByPk(cotizacion.id, {
      include: [
        {
          model: Evento,
          as: 'evento'
        },
        {
          model: Proveedor,
          as: 'proveedor'
        },
        {
          model: ItemCotizacion,
          as: 'items',
          include: [{
            model: ServicioTecnico,
            as: 'servicio'
          }]
        }
      ]
    });

    res.json(cotizacionActualizada);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar cotización' });
  }
};

exports.aceptarCotizacion = async (req, res) => {
  try {
    const cotizacion = await Cotizacion.findByPk(req.params.id, {
      include: [{ model: ItemCotizacion, as: 'items' }]
    });

    if (!cotizacion) {
      return res.status(404).json({ error: 'Cotización no encontrada' });
    }

    if (cotizacion.estado !== 'enviada' && cotizacion.estado !== 'pendiente') {
      return res.status(400).json({ error: 'La cotización no puede ser aceptada en su estado actual' });
    }

    await cotizacion.update({ estado: 'aceptada' });

    // Actualizar estado del evento
    const evento = await Evento.findByPk(cotizacion.evento_id);
    if (evento) {
      await evento.update({ estado: 'contratado' });
    }

    res.json({ message: 'Cotización aceptada exitosamente', cotizacion });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al aceptar cotización' });
  }
};

