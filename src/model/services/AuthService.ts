import User from "../entities/User"
import AuthRepository from "../repositories/AuthRepository"


class AuthService {

    async save(name: string, email : string, senha: string){
        if(!name || !email || !senha){
            throw "Todos os campos devem ser preenchidos"
        }
        const user = new User(name,email,senha);
        
        const register = new AuthRepository(user);
        return await register.create();
    }
}
const authService = new AuthService();

export default  authService;