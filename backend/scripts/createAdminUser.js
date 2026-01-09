const { Usuario } = require('../models');
const bcrypt = require('bcryptjs');

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const ADMIN_NOMBRE = process.env.ADMIN_NOMBRE || 'Administrador';

/**
 * Crea el usuario administrador por defecto si no existe
 */
const createAdminUser = async () => {
  try {
    // Verificar si ya existe un usuario admin
    const adminExistente = await Usuario.findOne({
      where: { email: ADMIN_EMAIL }
    });

    if (adminExistente) {
      console.log('ℹ️  Usuario administrador ya existe.');
      return adminExistente;
    }

    // Crear usuario administrador
    const admin = await Usuario.create({
      nombre: ADMIN_NOMBRE,
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      rol: 'admin',
      activo: true
    });

    console.log('✅ Usuario administrador creado exitosamente.');
    console.log(`📧 Email: ${ADMIN_EMAIL}`);
    console.log(`🔑 Contraseña: ${ADMIN_PASSWORD}`);
    console.log('⚠️  IMPORTANTE: Cambia la contraseña después del primer inicio de sesión.');

    return admin;
  } catch (error) {
    console.error('❌ Error al crear usuario administrador:', error.message);
    throw error;
  }
};

// Si se ejecuta directamente
if (require.main === module) {
  const { sequelize } = require('../config/database');
  
  (async () => {
    try {
      await sequelize.authenticate();
      console.log('✅ Conexión a la base de datos establecida.');
      
      await sequelize.sync();
      console.log('✅ Modelos sincronizados.');
      
      await createAdminUser();
      
      await sequelize.close();
      console.log('✅ Proceso completado.');
      process.exit(0);
    } catch (error) {
      console.error('❌ Error:', error);
      process.exit(1);
    }
  })();
}

module.exports = createAdminUser;

