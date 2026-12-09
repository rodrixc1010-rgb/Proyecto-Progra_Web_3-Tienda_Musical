import express from 'express';
import { loginUsuario, registrarUsuario, logoutUsuario } from '../controladores/usuarioControlador.js';

const router = express.Router();

router.post('/login', loginUsuario);
router.post('/registro', registrarUsuario); // Punto 9: Ruta de Registro
router.post('/logout', logoutUsuario);

export default router;