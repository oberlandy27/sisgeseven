const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Contrato = sequelize.define('Contrato', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  numero_contrato: {
    type: DataTypes.STRING(50),
    unique: true,
    allowNull: false
  },
  fecha_firma: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  fecha_inicio_servicio: {
    type: DataTypes.DATE,
    allowNull: false
  },
  fecha_fin_servicio: {
    type: DataTypes.DATE,
    allowNull: false
  },
  monto_total: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  condiciones_pago: {
    type: DataTypes.TEXT
  },
  estado: {
    type: DataTypes.ENUM('firmado', 'en_proceso', 'completado', 'cancelado'),
    defaultValue: 'firmado'
  },
  archivo_contrato: {
    type: DataTypes.STRING(255)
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
  tableName: 'contratos'
});

module.exports = Contrato;

