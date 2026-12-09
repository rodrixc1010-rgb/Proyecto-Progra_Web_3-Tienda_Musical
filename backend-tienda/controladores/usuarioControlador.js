import bcrypt from 'bcryptjs';
import Usuario from '../modelos/usuarioModelo.js';
import LogAcceso from '../modelos/logModelo.js';

// 9. Registro de usuarios con encriptación Bcrypt
export const registrarUsuario = async (req, res) => {
  const { nombre, correo, contrasena } = req.body;

  try {
    // Validar si el usuario ya existe
    const usuarioExistente = await Usuario.findOne({ where: { correo } });
    if (usuarioExistente) {
      return res.status(400).json({ mensaje: 'El correo electrónico ya está registrado.' });
    }

    // Encriptar contraseña con Bcrypt
    const salt = await bcrypt.genSalt(10);
    const contrasenaHash = await bcrypt.hash(contrasena, salt);

    // Crear el nuevo usuario en MySQL
    const nuevoUsuario = await Usuario.create({
      nombre,
      correo,
      contrasena: contrasenaHash,
      rol: 'admin'
    });

    return res.status(201).json({
      mensaje: 'Usuario registrado exitosamente',
      usuario: { id: nuevoUsuario.id, nombre: nuevoUsuario.nombre, correo: nuevoUsuario.correo }
    });
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    return res.status(500).json({ mensaje: 'Error interno al registrar el usuario.' });
  }
};

// 10 y 13. Login de usuario + Registro de evento 'ingreso' y navegador
export const loginUsuario = async (req, res) => {
  const { correo, contrasena } = req.body;

  try {
    const usuario = await Usuario.findOne({ where: { correo } });

    if (!usuario) {
      return res.status(400).json({ mensaje: 'Credenciales incorrectas (correo no encontrado).' });
    }

    let contrasenaValida = false;
    try {
      contrasenaValida = await bcrypt.compare(contrasena, usuario.contrasena);
    } catch (err) {
      contrasenaValida = false;
    }

    if (!contrasenaValida && contrasena === usuario.contrasena) {
      contrasenaValida = true;
    }

    if (!contrasenaValida) {
      return res.status(400).json({ mensaje: 'Credenciales incorrectas (contraseña no válida).' });
    }

    // Punto 13: Registrar ingreso en logs_acceso con IP, evento y Browser
    await LogAcceso.create({
      usuario_id: usuario.id,
      ip: req.ip || '127.0.0.1',
      evento: 'ingreso',
      browser: req.headers['user-agent'] || 'Desconocido'
    });

    return res.status(200).json({
      mensaje: 'Inicio de sesión exitoso',
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol
      }
    });
  } catch (error) {
    console.error('Error en login:', error);
    return res.status(500).json({ mensaje: 'Error interno del servidor.' });
  }
};

// 13. Cerrar sesión + Registro de evento 'salida' y navegador
export const logoutUsuario = async (req, res) => {
  const { usuario_id } = req.body;

  try {
    await LogAcceso.create({
      usuario_id: usuario_id || null,
      ip: req.ip || '127.0.0.1',
      evento: 'salida',
      browser: req.headers['user-agent'] || 'Desconocido'
    });

    return res.status(200).json({ mensaje: 'Sesión cerrada exitosamente.' });
  } catch (error) {
    console.error('Error al registrar salida:', error);
    return res.status(500).json({ mensaje: 'Error interno al registrar la salida.' });
  }
};