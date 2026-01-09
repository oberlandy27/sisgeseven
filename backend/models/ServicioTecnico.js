const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ServicioTecnico = sequelize.define('ServicioTecnico', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  categoria: {
    type: DataTypes.ENUM('sonido', 'iluminacion', 'pantallas', 'energia', 'personal_tecnico', 'equipamiento', 'otro'),
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT
  },
  unidad_medida: {
    type: DataTypes.ENUM('horas', 'dias', 'unidad', 'metros', 'kilovatios', 'personas'),
    allowNull: false,
    defaultValue: 'unidad'
  },
  precio_base: {
    type: DataTypes.DECIMAL(10, 2)
  },
  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'servicios_tecnicos'
});

module.exports = ServicioTecnico;

