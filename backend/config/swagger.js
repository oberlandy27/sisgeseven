const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Sistema de Gestión de Contratación de Técnica para Eventos',
      version: '1.0.0',
      description: 'API REST para la gestión inteligente del proceso de contratación de técnica para eventos (sonido, iluminación, pantallas, energía, personal técnico, etc.)',
      contact: {
        name: 'Soporte API',
        email: 'soporte@example.com'
      },
      license: {
        name: 'ISC',
        url: 'https://opensource.org/licenses/ISC'
      }
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`,
        description: 'Servidor de desarrollo'
      },
      {
        url: 'https://api.example.com',
        description: 'Servidor de producción'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Token JWT obtenido del endpoint de login'
        }
      },
      schemas: {
        // Usuario
        Usuario: {
          type: 'object',
          required: ['nombre', 'email', 'password'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID único del usuario',
              example: 1
            },
            nombre: {
              type: 'string',
              description: 'Nombre completo del usuario',
              example: 'Juan Pérez'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email del usuario',
              example: 'juan.perez@example.com'
            },
            password: {
              type: 'string',
              format: 'password',
              description: 'Contraseña del usuario (mínimo 6 caracteres)',
              example: 'password123'
            },
            rol: {
              type: 'string',
              enum: ['admin', 'coordinador', 'usuario'],
              description: 'Rol del usuario en el sistema',
              example: 'usuario',
              default: 'usuario'
            },
            activo: {
              type: 'boolean',
              description: 'Indica si el usuario está activo',
              example: true,
              default: true
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de creación'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de última actualización'
            }
          }
        },
        UsuarioResponse: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              example: 1
            },
            nombre: {
              type: 'string',
              example: 'Juan Pérez'
            },
            email: {
              type: 'string',
              example: 'juan.perez@example.com'
            },
            rol: {
              type: 'string',
              example: 'usuario'
            },
            activo: {
              type: 'boolean',
              example: true
            }
          }
        },
        // Evento
        Evento: {
          type: 'object',
          required: ['nombre', 'fecha_inicio', 'fecha_fin', 'ubicacion', 'tipo_evento'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID único del evento',
              example: 1
            },
            nombre: {
              type: 'string',
              description: 'Nombre del evento',
              example: 'Festival de Música 2024'
            },
            descripcion: {
              type: 'string',
              description: 'Descripción detallada del evento',
              example: 'Festival de música al aire libre con múltiples artistas'
            },
            fecha_inicio: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha y hora de inicio del evento',
              example: '2024-06-15T18:00:00Z'
            },
            fecha_fin: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha y hora de fin del evento',
              example: '2024-06-15T23:00:00Z'
            },
            ubicacion: {
              type: 'string',
              description: 'Ubicación del evento',
              example: 'Parque Central, Ciudad'
            },
            capacidad_estimada: {
              type: 'integer',
              description: 'Capacidad estimada de asistentes',
              example: 5000
            },
            tipo_evento: {
              type: 'string',
              enum: ['concierto', 'conferencia', 'festival', 'deportivo', 'corporativo', 'otro'],
              description: 'Tipo de evento',
              example: 'festival'
            },
            estado: {
              type: 'string',
              enum: ['planificacion', 'cotizacion', 'contratado', 'en_curso', 'completado', 'cancelado'],
              description: 'Estado actual del evento',
              example: 'planificacion',
              default: 'planificacion'
            },
            presupuesto_estimado: {
              type: 'number',
              format: 'decimal',
              description: 'Presupuesto estimado del evento',
              example: 50000.00
            },
            notas: {
              type: 'string',
              description: 'Notas adicionales sobre el evento',
              example: 'Requiere permisos especiales'
            },
            usuario_id: {
              type: 'integer',
              description: 'ID del usuario que creó el evento',
              example: 1
            }
          }
        },
        // ServicioTecnico
        ServicioTecnico: {
          type: 'object',
          required: ['nombre', 'categoria', 'unidad_medida'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID único del servicio técnico',
              example: 1
            },
            nombre: {
              type: 'string',
              description: 'Nombre del servicio técnico',
              example: 'Sistema de Sonido Profesional'
            },
            categoria: {
              type: 'string',
              enum: ['sonido', 'iluminacion', 'pantallas', 'energia', 'personal_tecnico', 'equipamiento', 'otro'],
              description: 'Categoría del servicio',
              example: 'sonido'
            },
            descripcion: {
              type: 'string',
              description: 'Descripción del servicio',
              example: 'Sistema de sonido de alta calidad con amplificadores y altavoces'
            },
            unidad_medida: {
              type: 'string',
              enum: ['horas', 'dias', 'unidad', 'metros', 'kilovatios', 'personas'],
              description: 'Unidad de medida del servicio',
              example: 'horas',
              default: 'unidad'
            },
            precio_base: {
              type: 'number',
              format: 'decimal',
              description: 'Precio base del servicio',
              example: 500.00
            },
            activo: {
              type: 'boolean',
              description: 'Indica si el servicio está activo',
              example: true,
              default: true
            }
          }
        },
        // Proveedor
        Proveedor: {
          type: 'object',
          required: ['nombre_empresa', 'contacto_nombre', 'email'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID único del proveedor',
              example: 1
            },
            nombre_empresa: {
              type: 'string',
              description: 'Nombre de la empresa proveedora',
              example: 'Técnica Profesional S.A.'
            },
            contacto_nombre: {
              type: 'string',
              description: 'Nombre del contacto principal',
              example: 'Carlos Rodríguez'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email de contacto',
              example: 'contacto@tecnicaprofesional.com'
            },
            telefono: {
              type: 'string',
              description: 'Teléfono de contacto',
              example: '+1234567890'
            },
            direccion: {
              type: 'string',
              description: 'Dirección de la empresa',
              example: 'Av. Principal 123, Ciudad'
            },
            servicios_ofrecidos: {
              type: 'array',
              items: {
                type: 'string'
              },
              description: 'Lista de servicios que ofrece el proveedor',
              example: ['sonido', 'iluminacion', 'pantallas']
            },
            calificacion: {
              type: 'number',
              format: 'decimal',
              minimum: 0,
              maximum: 5,
              description: 'Calificación del proveedor (0-5)',
              example: 4.5,
              default: 0
            },
            experiencia_anos: {
              type: 'integer',
              description: 'Años de experiencia del proveedor',
              example: 10
            },
            activo: {
              type: 'boolean',
              description: 'Indica si el proveedor está activo',
              example: true,
              default: true
            },
            notas: {
              type: 'string',
              description: 'Notas adicionales sobre el proveedor',
              example: 'Especializado en eventos grandes'
            }
          }
        },
        // Cotizacion
        Cotizacion: {
          type: 'object',
          required: ['evento_id', 'proveedor_id', 'items'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID único de la cotización',
              example: 1
            },
            numero_cotizacion: {
              type: 'string',
              description: 'Número único de la cotización',
              example: 'COT-20240615-1234'
            },
            fecha_emision: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de emisión de la cotización',
              example: '2024-06-01T10:00:00Z'
            },
            fecha_vencimiento: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de vencimiento de la cotización',
              example: '2024-06-10T23:59:59Z'
            },
            subtotal: {
              type: 'number',
              format: 'decimal',
              description: 'Subtotal de la cotización',
              example: 10000.00
            },
            impuestos: {
              type: 'number',
              format: 'decimal',
              description: 'Impuestos aplicados',
              example: 1600.00
            },
            descuento: {
              type: 'number',
              format: 'decimal',
              description: 'Descuento aplicado',
              example: 500.00
            },
            total: {
              type: 'number',
              format: 'decimal',
              description: 'Total de la cotización',
              example: 11100.00
            },
            estado: {
              type: 'string',
              enum: ['pendiente', 'enviada', 'aceptada', 'rechazada', 'vencida'],
              description: 'Estado de la cotización',
              example: 'pendiente',
              default: 'pendiente'
            },
            notas: {
              type: 'string',
              description: 'Notas adicionales',
              example: 'Incluye instalación y desmontaje'
            },
            evento_id: {
              type: 'integer',
              description: 'ID del evento relacionado',
              example: 1
            },
            proveedor_id: {
              type: 'integer',
              description: 'ID del proveedor',
              example: 1
            }
          }
        },
        ItemCotizacion: {
          type: 'object',
          required: ['servicio_tecnico_id', 'cantidad', 'precio_unitario'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID único del item',
              example: 1
            },
            cantidad: {
              type: 'number',
              format: 'decimal',
              description: 'Cantidad del servicio',
              example: 2.5
            },
            precio_unitario: {
              type: 'number',
              format: 'decimal',
              description: 'Precio unitario del servicio',
              example: 500.00
            },
            subtotal: {
              type: 'number',
              format: 'decimal',
              description: 'Subtotal del item (cantidad × precio_unitario)',
              example: 1250.00
            },
            descripcion: {
              type: 'string',
              description: 'Descripción adicional del item',
              example: 'Incluye técnico especializado'
            },
            servicio_tecnico_id: {
              type: 'integer',
              description: 'ID del servicio técnico',
              example: 1
            }
          }
        },
        CotizacionRequest: {
          type: 'object',
          required: ['evento_id', 'proveedor_id', 'items'],
          properties: {
            evento_id: {
              type: 'integer',
              description: 'ID del evento',
              example: 1
            },
            proveedor_id: {
              type: 'integer',
              description: 'ID del proveedor',
              example: 1
            },
            fecha_vencimiento: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de vencimiento de la cotización',
              example: '2024-06-10T23:59:59Z'
            },
            notas: {
              type: 'string',
              description: 'Notas adicionales',
              example: 'Incluye instalación y desmontaje'
            },
            items: {
              type: 'array',
              description: 'Lista de items de la cotización',
              items: {
                $ref: '#/components/schemas/ItemCotizacion'
              },
              minItems: 1
            }
          }
        },
        // Contrato
        Contrato: {
          type: 'object',
          required: ['evento_id', 'proveedor_id', 'fecha_inicio_servicio', 'fecha_fin_servicio', 'monto_total'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID único del contrato',
              example: 1
            },
            numero_contrato: {
              type: 'string',
              description: 'Número único del contrato',
              example: 'CONT-20240615-5678'
            },
            fecha_firma: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de firma del contrato',
              example: '2024-06-05T10:00:00Z'
            },
            fecha_inicio_servicio: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de inicio del servicio',
              example: '2024-06-15T08:00:00Z'
            },
            fecha_fin_servicio: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de fin del servicio',
              example: '2024-06-16T02:00:00Z'
            },
            monto_total: {
              type: 'number',
              format: 'decimal',
              description: 'Monto total del contrato',
              example: 11100.00
            },
            condiciones_pago: {
              type: 'string',
              description: 'Condiciones de pago',
              example: '50% anticipo, 50% al finalizar el evento'
            },
            estado: {
              type: 'string',
              enum: ['firmado', 'en_proceso', 'completado', 'cancelado'],
              description: 'Estado del contrato',
              example: 'firmado',
              default: 'firmado'
            },
            archivo_contrato: {
              type: 'string',
              description: 'Ruta al archivo del contrato',
              example: '/uploads/contratos/contrato_123.pdf'
            },
            notas: {
              type: 'string',
              description: 'Notas adicionales',
              example: 'Requiere seguro de responsabilidad civil'
            },
            evento_id: {
              type: 'integer',
              description: 'ID del evento relacionado',
              example: 1
            },
            proveedor_id: {
              type: 'integer',
              description: 'ID del proveedor',
              example: 1
            }
          }
        },
        // Errores
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Mensaje de error',
              example: 'Recurso no encontrado'
            },
            stack: {
              type: 'string',
              description: 'Stack trace del error (solo en desarrollo)'
            }
          }
        },
        ValidationError: {
          type: 'object',
          properties: {
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  msg: {
                    type: 'string',
                    example: 'El nombre es requerido'
                  },
                  param: {
                    type: 'string',
                    example: 'nombre'
                  },
                  location: {
                    type: 'string',
                    example: 'body'
                  }
                }
              }
            }
          }
        },
        // Respuestas paginadas
        PaginatedResponse: {
          type: 'object',
          properties: {
            total: {
              type: 'integer',
              description: 'Total de registros',
              example: 100
            },
            page: {
              type: 'integer',
              description: 'Página actual',
              example: 1
            },
            totalPages: {
              type: 'integer',
              description: 'Total de páginas',
              example: 10
            }
          }
        },
        // Respuestas de autenticación
        AuthResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Login exitoso'
            },
            token: {
              type: 'string',
              description: 'Token JWT para autenticación',
              example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
            },
            usuario: {
              $ref: '#/components/schemas/UsuarioResponse'
            }
          }
        }
      }
    },
    tags: [
      {
        name: 'Sistema',
        description: 'Endpoints del sistema'
      },
      {
        name: 'Autenticación',
        description: 'Endpoints para registro, login y gestión de usuarios'
      },
      {
        name: 'Eventos',
        description: 'Gestión de eventos'
      },
      {
        name: 'Proveedores',
        description: 'Gestión de proveedores de servicios técnicos'
      },
      {
        name: 'Servicios Técnicos',
        description: 'Catálogo de servicios técnicos disponibles'
      },
      {
        name: 'Cotizaciones',
        description: 'Sistema de cotizaciones para eventos'
      },
      {
        name: 'Contratos',
        description: 'Gestión de contratos generados a partir de cotizaciones'
      }
    ]
  },
  apis: ['./routes/*.js', './server.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;

