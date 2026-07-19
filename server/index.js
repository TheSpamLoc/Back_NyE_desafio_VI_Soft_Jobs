import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import usuariosRoutes from './src/routes/usuariosRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/', usuariosRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor de Soft Jobs levantado en el puerto ${PORT}`);
});