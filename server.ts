import Express from "express";
import rotas from "./src/routes/route";


const app = Express();

app.use(Express.json());
app.use("/auth",rotas);

app.listen(3000,()=>{
    console.log("Servidor Rodando na porta: 3000");
})
