const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Evento = sequelize.define('Evento', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT
  },
  fecha_inicio: {
    type: DataTypes.DATE,
    allowNull: false
  },
  fecha_fin: {
    type: DataTypes.DATE,
    allowNull: false
  },
  ubicacion: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  capacidad_estimada: {
    type: DataTypes.INTEGER
  },
  tipo_evento: {
    type: DataTypes.ENUM('concierto', 'conferencia', 'festival', 'deportivo', 'corporativo', 'otro'),
    allowNull: false
  },
  estado: {
    type: DataTypes.ENUM('planificacion', 'cotizacion', 'contratado', 'en_curso', 'completado', 'cancelado'),
    defaultValue: 'planificacion'
  },
  presupuesto_estimado: {
    type: DataTypes.DECIMAL(12, 2)
  },
  notas: {
    type: DataTypes.TEXT
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'usuarios',
      key: 'id'
    }
  }
}, {
  tableName: 'eventos'
});

module.exports = Evento;

