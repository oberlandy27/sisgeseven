# Frontend - Sistema de Gestión de Contratación de Técnica

Frontend desarrollado en Angular 21 para la gestión inteligente del proceso de contratación de técnica para eventos.

## 🚀 Características

- **Angular 21** con standalone components
- **Angular Material** para UI moderna
- **Autenticación JWT** completa
- **Gestión de Eventos, Proveedores, Servicios, Cotizaciones y Contratos**
- **Dashboard** con estadísticas
- **Responsive Design**

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- npm

## 🔧 Instalación

1. **Instalar dependencias**

```bash
cd frontend
npm install
```

2. **Configurar variables de entorno**

El archivo `src/environments/environment.ts` ya está configurado para conectarse al backend en `http://localhost:3000`. Si necesitas cambiar la URL, edita este archivo.

3. **Iniciar el servidor de desarrollo**

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200`

## 🔐 Credenciales por Defecto

- **Email**: `admin@example.com`
- **Contraseña**: `admin123`

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/          # Componentes de la aplicación
│   │   │   ├── login/           # Componente de login
│   │   │   ├── layout/          # Layout principal con sidebar
│   │   │   ├── dashboard/       # Dashboard principal
│   │   │   ├── eventos/         # Módulo de eventos
│   │   │   ├── proveedores/     # Módulo de proveedores
│   │   │   ├── servicios-tecnicos/  # Módulo de servicios
│   │   │   ├── cotizaciones/    # Módulo de cotizaciones
│   │   │   └── contratos/       # Módulo de contratos
│   │   ├── services/            # Servicios para comunicación con API
│   │   ├── models/              # Modelos/Interfaces TypeScript
│   │   ├── guards/              # Guards de autenticación
│   │   ├── interceptors/        # Interceptores HTTP
│   │   └── app.routes.ts        # Configuración de rutas
│   ├── environments/            # Variables de entorno
│   └── styles.scss              # Estilos globales
└── package.json
```

## 🛠️ Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm run build` - Compila la aplicación para producción
- `npm test` - Ejecuta las pruebas

## 📝 Componentes Implementados

### ✅ Completados

- ✅ Login Component
- ✅ Layout Component (con sidebar y navbar)
- ✅ Dashboard Component
- ✅ Eventos List Component
- ✅ Evento Form Component

### 🚧 Pendientes (seguir el mismo patrón)

Los siguientes componentes siguen el mismo patrón que los eventos:

- **Proveedores**: `proveedores-list` y `proveedor-form`
- **Servicios Técnicos**: `servicios-list` y `servicio-form`
- **Cotizaciones**: `cotizaciones-list`, `cotizacion-form` y `cotizacion-detail`
- **Contratos**: `contratos-list`, `contrato-form` y `contrato-detail`

## 🔌 Conexión con Backend

El frontend está configurado para conectarse al backend en:
- **Desarrollo**: `http://localhost:3000/api`
- **Producción**: Configurar en `environment.prod.ts`

## 🎨 Angular Material

La aplicación usa Angular Material con el tema Indigo-Pink. Puedes cambiar el tema editando `styles.scss`.

## 📱 Responsive

El diseño es responsive y se adapta a diferentes tamaños de pantalla.

## 🔒 Autenticación

- El token JWT se almacena en localStorage
- Se envía automáticamente en todas las peticiones HTTP mediante el interceptor
- Las rutas protegidas usan el `authGuard`

## 🐛 Solución de Problemas

### Error de CORS
- Asegúrate de que el backend esté corriendo
- Verifica que la URL en `environment.ts` sea correcta
- El backend debe tener CORS configurado correctamente

### Error de conexión
- Verifica que el backend esté corriendo en el puerto 3000
- Revisa la consola del navegador para más detalles

## 📄 Licencia

ISC
