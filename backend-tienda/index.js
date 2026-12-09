import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import db from './config/bd.js';
import productoRutas from './rutas/productoRutas.js';
import usuarioRutas from './rutas/usuarioRutas.js';

const app = express();

app.use(cors());
app.use(express.json());

// Punto 15: Configuración de Swagger (OpenAPI 3.0)
const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: '🎵 MusicStore API - Documentación Oficial',
    version: '1.0.0',
    description: 'API RESTful para el catálogo de instrumentos, autenticación con Bcrypt y auditoría de accesos (logs_acceso).'
  },
  servers: [
    {
      url: 'http://localhost:3001',
      description: 'Servidor Local de Desarrollo'
    }
  ],
  paths: {
    '/productos': {
      get: {
        summary: 'Obtener todos los productos',
        description: 'Retorna el catálogo completo de instrumentos almacenados en MySQL.',
        responses: { 200: { description: 'Lista de productos obtenida con éxito' } }
      },
      post: {
        summary: 'Crear un nuevo producto',
        description: 'Agrega un instrumento musical a la base de datos.',
        responses: { 201: { description: 'Producto registrado exitosamente' } }
      }
    },
    '/productos/{id}': {
      patch: {
        summary: 'Actualizar o inactivar producto (Eliminación Lógica - Punto 3)',
        description: 'Permite editar los datos de un instrumento o cambiar su estado a Inactivo/Activo.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' },
            description: 'ID del producto'
          }
        ],
        responses: { 200: { description: 'Producto actualizado exitosamente' } }
      }
    },
    '/usuarios/registro': {
      post: {
        summary: 'Registrar nuevo usuario (Punto 9)',
        description: 'Registra un usuario con encriptación de contraseña Bcrypt.',
        responses: { 201: { description: 'Usuario registrado exitosamente' } }
      }
    },
    '/usuarios/login': {
      post: {
        summary: 'Iniciar sesión (Puntos 10 y 13)',
        description: 'Valida credenciales y genera el log de acceso con evento ingreso e IP.',
        responses: { 200: { description: 'Inicio de sesión exitoso' } }
      }
    },
    '/usuarios/logout': {
      post: {
        summary: 'Cerrar sesión (Punto 13)',
        description: 'Registra el evento de salida en la tabla logs_acceso.',
        responses: { 200: { description: 'Sesión cerrada exitosamente' } }
      }
    }
  }
};

// Ruta interactiva para la documentación de Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Probar conexión a la base de datos
try {
  await db.authenticate();
  console.log('Conexión a la base de datos MySQL establecida correctamente.');
} catch (error) {
  console.error('Error al conectar con la base de datos MySQL:', error);
}

// Rutas de la API
app.use('/productos', productoRutas);
app.use('/usuarios', usuarioRutas);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
  console.log(`Documentación de Swagger lista en http://localhost:${PORT}/api-docs`);
});