const { sequelize } = require('../config/database');
const Usuario = require('./Usuario');
const Evento = require('./Evento');
const ServicioTecnico = require('./ServicioTecnico');
const Proveedor = require('./Proveedor');
const Cotizacion = require('./Cotizacion');
const ItemCotizacion = require('./ItemCotizacion');
const Contrato = require('./Contrato');

// Definir relaciones
Evento.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
Usuario.hasMany(Evento, { foreignKey: 'usuario_id', as: 'eventos' });

Cotizacion.belongsTo(Evento, { foreignKey: 'evento_id', as: 'evento' });
Evento.hasMany(Cotizacion, { foreignKey: 'evento_id', as: 'cotizaciones' });

Cotizacion.belongsTo(Proveedor, { foreignKey: 'proveedor_id', as: 'proveedor' });
Proveedor.hasMany(Cotizacion, { foreignKey: 'proveedor_id', as: 'cotizaciones' });

ItemCotizacion.belongsTo(Cotizacion, { foreignKey: 'cotizacion_id', as: 'cotizacion' });
Cotizacion.hasMany(ItemCotizacion, { foreignKey: 'cotizacion_id', as: 'items' });

ItemCotizacion.belongsTo(ServicioTecnico, { foreignKey: 'servicio_tecnico_id', as: 'servicio' });
ServicioTecnico.hasMany(ItemCotizacion, { foreignKey: 'servicio_tecnico_id', as: 'items_cotizacion' });

Contrato.belongsTo(Evento, { foreignKey: 'evento_id', as: 'evento' });
Evento.hasOne(Contrato, { foreignKey: 'evento_id', as: 'contrato' });

Contrato.belongsTo(Proveedor, { foreignKey: 'proveedor_id', as: 'proveedor' });
Proveedor.hasMany(Contrato, { foreignKey: 'proveedor_id', as: 'contratos' });

module.exports = {
  sequelize,
  Usuario,
  Evento,
  ServicioTecnico,
  Proveedor,
  Cotizacion,
  ItemCotizacion,
  Contrato
};

