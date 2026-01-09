const { Contrato, Evento, Proveedor, Cotizacion } = require('../models');
const { validationResult } = require('express-validator');

const generarNumeroContrato = () => {
  const fecha = new Date();
  const año = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `CONT-${año}${mes}${dia}-${random}`;
};

exports.obtenerContratos = async (req, res) => {
  try {
    const { evento_id, proveedor_id, estado, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (evento_id) where.evento_id = evento_id;
    if (proveedor_id) where.proveedor_id = proveedor_id;
    if (estado) where.estado = estado;

    const contratos = await Contrato.findAndCountAll({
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
      order: [['fecha_firma', 'DESC']]
    });

    res.json({
      contratos: contratos.rows,
      total: contratos.count,
      page: parseInt(page),
      totalPages: Math.ceil(contratos.count / limit)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener contratos' });
  }
};

exports.obtenerContrato = async (req, res) => {
  try {
    const contrato = await Contrato.findByPk(req.params.id, {
      include: [
        {
          model: Evento,
          as: 'evento'
        },
        {
          model: Proveedor,
          as: 'proveedor'
        }
      ]
    });

    if (!contrato) {
      return res.status(404).json({ error: 'Contrato no encontrado' });
    }

    res.json(contrato);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener contrato' });
  }
};

exports.crearContrato = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { evento_id, proveedor_id, cotizacion_id, fecha_inicio_servicio, fecha_fin_servicio, condiciones_pago, notas } = req.body;

    // Verificar que el evento y proveedor existan
    const evento = await Evento.findByPk(evento_id);
    const proveedor = await Proveedor.findByPk(proveedor_id);

    if (!evento) {
      return res.status(404).json({ error: 'Evento no encontrado' });
    }
    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }

    // Si hay cotización, obtener el monto total
    let monto_total = req.body.monto_total;
    if (cotizacion_id) {
      const cotizacion = await Cotizacion.findByPk(cotizacion_id);
      if (cotizacion) {
        monto_total = cotizacion.total;
        // Marcar cotización como aceptada
        await cotizacion.update({ estado: 'aceptada' });
      }
    }

    const contrato = await Contrato.create({
      numero_contrato: generarNumeroContrato(),
      evento_id,
      proveedor_id,
      fecha_inicio_servicio,
      fecha_fin_servicio,
      monto_total,
      condiciones_pago,
      notas,
      estado: 'firmado'
    });

    // Actualizar estado del evento
    await evento.update({ estado: 'contratado' });

    const contratoCompleto = await Contrato.findByPk(contrato.id, {
      include: [
        {
          model: Evento,
          as: 'evento'
        },
        {
          model: Proveedor,
          as: 'proveedor'
        }
      ]
    });

    res.status(201).json(contratoCompleto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear contrato' });
  }
};

exports.actualizarContrato = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const contrato = await Contrato.findByPk(req.params.id);
    if (!contrato) {
      return res.status(404).json({ error: 'Contrato no encontrado' });
    }

    await contrato.update(req.body);

    const contratoActualizado = await Contrato.findByPk(contrato.id, {
      include: [
        {
          model: Evento,
          as: 'evento'
        },
        {
          model: Proveedor,
          as: 'proveedor'
        }
      ]
    });

    res.json(contratoActualizado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar contrato' });
  }
};

