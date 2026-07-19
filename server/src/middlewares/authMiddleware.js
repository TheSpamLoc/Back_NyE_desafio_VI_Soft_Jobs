import jwt from 'jsonwebtoken';

export const verificarToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ error: "Token no proporcionado" });
        }

        const token = authHeader.split(" ")[1];

        const payloadDecodificado = jwt.verify(token, process.env.JWT_SECRET);

        req.user = payloadDecodificado;

        next();
    } catch (error) {
        return res.status(401).json({ error: "Token inválido o expirado" });
    }
};