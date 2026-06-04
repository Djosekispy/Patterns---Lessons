import User from "../entities/User";
import path from 'path';
import  fs from 'fs';


export default class AuthRepository{

    private us : User;

    constructor( us : User){
        this.us = us;
    }

    async create(){
        try {
            const caminho = path.join(__dirname,'../database/user.json');
            fs.writeFileSync(caminho,JSON.stringify(this.us),'utf-8');
        } catch (error) {
            throw error;
        }
    }
}