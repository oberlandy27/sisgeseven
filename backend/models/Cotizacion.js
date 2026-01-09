const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Cotizacion = sequelize.define('Cotizacion', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  numero_cotizacion: {
    type: DataTypes.STRING(50),
    unique: true,
    allowNull: false
  },
  fecha_emision: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  fecha_vencimiento: {
    type: DataTypes.DATE
  },
  subtotal: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0
  },
  impuestos: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0
  },
  descuento: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0
  },
  total: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0
  },
  estado: {
    type: DataTypes.ENUM('pendiente', 'enviada', 'aceptada', 'rechazada', 'vencida'),
    defaultValue: 'pendiente'
  },
  notas: {
    type: DataTypes.TEXT
  },
  evento_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'eventos',
      key: 'id'
    }
  },
  proveedor_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'proveedores',
      key: 'id'
    }
  }
}, {
  tableName: 'cotizaciones',
  hooks: {
    beforeSave: (cotizacion) => {
      if (cotizacion.subtotal !== undefined && cotizacion.impuestos !== undefined && cotizacion.descuento !== undefined) {
        cotizacion.total = parseFloat(cotizacion.subtotal) + parseFloat(cotizacion.impuestos) - parseFloat(cotizacion.descuento);
      }
    }
  }
});

module.exports = Cotizacion;

