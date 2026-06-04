import { Request, Response } from "express";
import authService from "../model/services/AuthService";

 class AuthController {

    salvar = async (req: Request, res: Response)=>{
        const { nome, email, senha} = req.body;

        try {
            const toSave = await authService.save(nome,email,senha)
            return res.json({message : "Dados salvos com sucesso"}).status(200);
        } catch (error) {
            return res.json({message : `${error}`}).status(400);
        }
    }
}

const authController  = new AuthController();

export default authController;