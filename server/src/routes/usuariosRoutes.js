import { Router } from 'express';
import { usuariosController } from '../controllers/usuariosController.js';
import { verificarToken } from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/usuarios', usuariosController.registrarUsuario);
router.post('/login', usuariosController.loginUsuario);
router.get('/usuarios', verificarToken, usuariosController.obtenerPerfil);

export default router;