'use strict';

const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface, Sequelize) {
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
    const ADMIN_NOMBRE = process.env.ADMIN_NOMBRE || 'Administrador';

    // Verificar si ya existe
    const [existingUsers] = await queryInterface.sequelize.query(
      `SELECT id FROM usuarios WHERE email = '${ADMIN_EMAIL}' LIMIT 1`
    );

    if (existingUsers.length > 0) {
      console.log('ℹ️  Usuario administrador ya existe, omitiendo creación.');
      return;
    }

    // Hashear contraseña
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

    // Crear usuario administrador
    await queryInterface.bulkInsert('usuarios', [{
      nombre: ADMIN_NOMBRE,
      email: ADMIN_EMAIL,
      password: hashedPassword,
      rol: 'admin',
      activo: true,
      created_at: new Date(),
      updated_at: new Date()
    }]);

    console.log('✅ Usuario administrador creado exitosamente.');
    console.log(`📧 Email: ${ADMIN_EMAIL}`);
    console.log(`🔑 Contraseña: ${ADMIN_PASSWORD}`);
  },

  async down(queryInterface, Sequelize) {
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
    
    await queryInterface.bulkDelete('usuarios', {
      email: ADMIN_EMAIL
    });
  }
};

