import pool from '../config/db.js';

const crearUsuario = async (email, passwordEncriptada, rol, lenguage) => {
    const consulta = "INSERT INTO usuarios VALUES (DEFAULT, $1, $2, $3, $4) RETURNING *";
    const valores = [email, passwordEncriptada, rol, lenguage];
    const { rows } = await pool.query(consulta, valores);
    return rows[0];
};

const buscarUsuarioPorEmail = async (email) => {
    const consulta = "SELECT * FROM usuarios WHERE email = $1";
    const valores = [email];
    const { rows } = await pool.query(consulta, valores);
    return rows[0];
};

export const usuariosModel = {
    crearUsuario,
    buscarUsuarioPorEmail
};