import {Router } from 'express';
import authController from '../controllers/authController';

const rotas = Router();

rotas.post("/save",authController.salvar);


export default rotas;