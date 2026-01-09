const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ItemCotizacion = sequelize.define('ItemCotizacion', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  cantidad: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 1
  },
  precio_unitario: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  subtotal: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT
  },
  cotizacion_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'cotizaciones',
      key: 'id'
    }
  },
  servicio_tecnico_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'servicios_tecnicos',
      key: 'id'
    }
  }
}, {
  tableName: 'items_cotizacion',
  hooks: {
    beforeSave: (item) => {
      if (item.cantidad !== undefined && item.precio_unitario !== undefined) {
        item.subtotal = parseFloat(item.cantidad) * parseFloat(item.precio_unitario);
      }
    }
  }
});

module.exports = ItemCotizacion;

