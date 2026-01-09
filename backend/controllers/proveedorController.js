const { Proveedor } = require('../models');
const { validationResult } = require('express-validator');
const { Op } = require('sequelize');

exports.obtenerProveedores = async (req, res) => {
  try {
    const { activo, categoria_servicio, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (activo !== undefined) where.activo = activo === 'true';
    if (categoria_servicio) {
      where.servicios_ofrecidos = { [Op.contains]: [categoria_servicio] };
    }

    const proveedores = await Proveedor.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['calificacion', 'DESC'], ['nombre_empresa', 'ASC']]
    });

    res.json({
      proveedores: proveedores.rows,
      total: proveedores.count,
      page: parseInt(page),
      totalPages: Math.ceil(proveedores.count / limit)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener proveedores' });
  }
};

exports.obtenerProveedor = async (req, res) => {
  try {
    const proveedor = await Proveedor.findByPk(req.params.id);
    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }
    res.json(proveedor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener proveedor' });
  }
};

exports.crearProveedor = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const proveedor = await Proveedor.create(req.body);
    res.status(201).json(proveedor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear proveedor' });
  }
};

exports.actualizarProveedor = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const proveedor = await Proveedor.findByPk(req.params.id);
    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }

    await proveedor.update(req.body);
    res.json(proveedor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar proveedor' });
  }
};

exports.eliminarProveedor = async (req, res) => {
  try {
    const proveedor = await Proveedor.findByPk(req.params.id);
    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }

    await proveedor.update({ activo: false });
    res.json({ message: 'Proveedor desactivado exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar proveedor' });
  }
};

