import { MongoClient } from "mongodb";

const cliente = new MongoClient("mongodb+srv://rssilvacontato_db_user:123@clusterdb.egbtfzj.mongodb.net/?retryWrites=true&w=majority&appName=ClusterDB")

let documentoColecao;
let usuariosColecao;

try{
    await cliente.connect();

    const db = cliente.db("alura-websockets");
    documentoColecao = db.collection("documentos");
    usuariosColecao = db.collection("usuarios");

    console.log("Conectado ao DB!")
}catch(erro) {
    console.log(erro)
}

export { documentoColecao, usuariosColecao };
