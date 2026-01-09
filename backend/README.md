# Sistema de Gestión Inteligente de Contratación de Técnica para Eventos

Backend desarrollado en Node.js con Express y PostgreSQL para la gestión inteligente del proceso de contratación de técnica para eventos (sonido, iluminación, pantallas, energía, personal técnico, etc.).

## 🚀 Características

- **Gestión de Eventos**: Creación y administración de eventos con toda su información
- **Catálogo de Servicios Técnicos**: Sonido, iluminación, pantallas, energía, personal técnico, etc.
- **Proveedores**: Base de datos de proveedores con calificaciones y experiencia
- **Cotizaciones**: Sistema completo de cotizaciones con múltiples items
- **Contratos**: Gestión de contratos generados a partir de cotizaciones aceptadas
- **Autenticación JWT**: Sistema seguro de autenticación y autorización
- **API RESTful**: Endpoints bien estructurados y documentados
- **Documentación Swagger**: Documentación interactiva completa de la API

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- PostgreSQL (v12 o superior)
- npm o yarn

## 🔧 Instalación

1. **Clonar o navegar al directorio del proyecto**
```bash
cd backend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crea un archivo `.env` en la raíz del directorio `backend` basándote en `.env.example`:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=gestion_contratacion_tecnica
DB_USER=postgres
DB_PASSWORD=tu_password

JWT_SECRET=tu_secret_key_super_segura_aqui
JWT_EXPIRE=7d

CORS_ORIGIN=http://localhost:3000

# Usuario Administrador por Defecto (opcional)
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
ADMIN_NOMBRE=Administrador
```

4. **Crear la base de datos en PostgreSQL**

```sql
CREATE DATABASE gestion_contratacion_tecnica;
```

5. **Iniciar el servidor**

```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

El servidor estará disponible en `http://localhost:3000`

6. **Usuario Administrador por Defecto**

El sistema crea automáticamente un usuario administrador al iniciar en modo desarrollo. Las credenciales por defecto son:

- **Email**: `admin@example.com`
- **Contraseña**: `admin123`
- **Rol**: `admin`

⚠️ **IMPORTANTE**: Cambia la contraseña después del primer inicio de sesión por seguridad.

Puedes personalizar estas credenciales agregando las siguientes variables al archivo `.env`:
```env
ADMIN_EMAIL=tu_email@example.com
ADMIN_PASSWORD=tu_contraseña_segura
ADMIN_NOMBRE=Tu Nombre
```

También puedes crear el usuario administrador manualmente ejecutando:
```bash
npm run create-admin
```

7. **Acceder a la documentación Swagger**

Una vez iniciado el servidor, puedes acceder a la documentación interactiva de la API en:
```
http://localhost:3000/api-docs
```

La documentación Swagger incluye:
- Todos los endpoints disponibles
- Esquemas de datos completos
- Ejemplos de requests y responses
- Capacidad de probar los endpoints directamente desde el navegador
- Autenticación JWT integrada

## 📚 Estructura del Proyecto

```
backend/
├── config/
│   └── database.js          # Configuración de Sequelize
├── controllers/
│   ├── authController.js
│   ├── eventoController.js
│   ├── proveedorController.js
│   ├── cotizacionController.js
│   ├── servicioTecnicoController.js
│   └── contratoController.js
├── middleware/
│   └── auth.js              # Middleware de autenticación
├── models/
│   ├── index.js             # Relaciones entre modelos
│   ├── Usuario.js
│   ├── Evento.js
│   ├── ServicioTecnico.js
│   ├── Proveedor.js
│   ├── Cotizacion.js
│   ├── ItemCotizacion.js
│   └── Contrato.js
├── routes/
│   ├── index.js
│   ├── authRoutes.js
│   ├── eventoRoutes.js
│   ├── proveedorRoutes.js
│   ├── cotizacionRoutes.js
│   ├── servicioTecnicoRoutes.js
│   └── contratoRoutes.js
├── server.js                # Punto de entrada de la aplicación
├── package.json
└── README.md
```

## 🔐 Autenticación

Todas las rutas (excepto `/api/auth/registro` y `/api/auth/login`) requieren autenticación. Incluye el token JWT en el header:

```
Authorization: Bearer <tu_token>
```

**Nota**: En la documentación Swagger, puedes usar el botón "Authorize" para ingresar tu token JWT y probar los endpoints protegidos directamente desde el navegador.

## 📡 Endpoints de la API

### Autenticación
- `POST /api/auth/registro` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/perfil` - Obtener perfil del usuario autenticado

### Eventos
- `GET /api/eventos` - Listar eventos (con filtros y paginación)
- `GET /api/eventos/:id` - Obtener evento por ID
- `POST /api/eventos` - Crear nuevo evento
- `PUT /api/eventos/:id` - Actualizar evento
- `DELETE /api/eventos/:id` - Eliminar evento

### Proveedores
- `GET /api/proveedores` - Listar proveedores
- `GET /api/proveedores/:id` - Obtener proveedor por ID
- `POST /api/proveedores` - Crear nuevo proveedor
- `PUT /api/proveedores/:id` - Actualizar proveedor
- `DELETE /api/proveedores/:id` - Desactivar proveedor

### Servicios Técnicos
- `GET /api/servicios-tecnicos` - Listar servicios técnicos
- `GET /api/servicios-tecnicos/:id` - Obtener servicio por ID
- `POST /api/servicios-tecnicos` - Crear nuevo servicio
- `PUT /api/servicios-tecnicos/:id` - Actualizar servicio
- `DELETE /api/servicios-tecnicos/:id` - Desactivar servicio

### Cotizaciones
- `GET /api/cotizaciones` - Listar cotizaciones
- `GET /api/cotizaciones/:id` - Obtener cotización por ID (con items)
- `POST /api/cotizaciones` - Crear nueva cotización
- `PUT /api/cotizaciones/:id` - Actualizar cotización
- `PATCH /api/cotizaciones/:id/aceptar` - Aceptar cotización

### Contratos
- `GET /api/contratos` - Listar contratos
- `GET /api/contratos/:id` - Obtener contrato por ID
- `POST /api/contratos` - Crear nuevo contrato
- `PUT /api/contratos/:id` - Actualizar contrato

## 📊 Modelos de Datos

### Usuario
- id, nombre, email, password, rol (admin/coordinador/usuario), activo

### Evento
- id, nombre, descripcion, fecha_inicio, fecha_fin, ubicacion, capacidad_estimada, tipo_evento, estado, presupuesto_estimado, notas, usuario_id

### ServicioTecnico
- id, nombre, categoria, descripcion, unidad_medida, precio_base, activo

### Proveedor
- id, nombre_empresa, contacto_nombre, email, telefono, direccion, servicios_ofrecidos, calificacion, experiencia_anos, activo, notas

### Cotizacion
- id, numero_cotizacion, fecha_emision, fecha_vencimiento, subtotal, impuestos, descuento, total, estado, notas, evento_id, proveedor_id

### ItemCotizacion
- id, cantidad, precio_unitario, subtotal, descripcion, cotizacion_id, servicio_tecnico_id

### Contrato
- id, numero_contrato, fecha_firma, fecha_inicio_servicio, fecha_fin_servicio, monto_total, condiciones_pago, estado, archivo_contrato, notas, evento_id, proveedor_id

## 🔒 Roles de Usuario

- **admin**: Acceso completo al sistema
- **coordinador**: Puede gestionar eventos, cotizaciones y contratos
- **usuario**: Acceso básico para consultar información

## 🛠️ Scripts Disponibles

- `npm start` - Inicia el servidor en modo producción
- `npm run dev` - Inicia el servidor en modo desarrollo con nodemon
- `npm run migrate` - Ejecuta migraciones de base de datos
- `npm run seed` - Ejecuta seeders para datos iniciales
- `npm run create-admin` - Crea el usuario administrador por defecto

## 📝 Notas

- La base de datos se sincroniza automáticamente en modo desarrollo
- El usuario administrador se crea automáticamente al iniciar en modo desarrollo
- Las contraseñas se hashean automáticamente usando bcrypt
- Los totales de cotizaciones se calculan automáticamente
- Los números de cotización y contrato se generan automáticamente
- **IMPORTANTE**: Cambia la contraseña del usuario administrador por defecto después del primer inicio de sesión

## 🐛 Solución de Problemas

### Error de conexión a PostgreSQL
- Verifica que PostgreSQL esté corriendo
- Confirma las credenciales en el archivo `.env`
- Asegúrate de que la base de datos exista

### Error de autenticación
- Verifica que el token JWT sea válido
- Confirma que el usuario esté activo
- Revisa que el JWT_SECRET esté configurado

## 📄 Licencia

ISC

## 👤 Autor

Sistema desarrollado para la gestión inteligente de contratación de técnica para eventos.

