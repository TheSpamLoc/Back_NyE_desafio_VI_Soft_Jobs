import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { usuariosModel } from '../models/usuariosModel.js';

const registrarUsuario = async (req, res) => {
    try {
        const { email, password, rol, lenguage } = req.body;
        const passwordEncriptada = await bcrypt.hash(password, 10);

        await usuariosModel.crearUsuario(email, passwordEncriptada, rol, lenguage);
        res.status(201).json({ message: "Usuario registrado con éxito" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const loginUsuario = async (req, res) => {
    try {
        const { email, password } = req.body;
        const usuario = await usuariosModel.buscarUsuarioPorEmail(email);

        if (!usuario) {
            return res.status(401).json({ error: "Email o contraseña incorrecta" });
        }

        const passwordValida = await bcrypt.compare(password, usuario.password);

        if (!passwordValida) {
            return res.status(401).json({ error: "Email o contraseña incorrecta" });
        }

        const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const obtenerPerfil = async (req, res) => {
    try {
        const { email } = req.user;
        const usuario = await usuariosModel.buscarUsuarioPorEmail(email);
        res.json([usuario]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const usuariosController = {
    registrarUsuario,
    loginUsuario,
    obtenerPerfil
};