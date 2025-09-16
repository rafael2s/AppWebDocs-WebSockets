import { MongoClient } from "mongodb";

const cliente = new MongoClient("mongodb+srv://rssilvacontato_db_user:123@clusterdb.egbtfzj.mongodb.net/?retryWrites=true&w=majority&appName=ClusterDB")

let documentoColecao;

try{
    await cliente.connect();

    const db = cliente.db("alura-websockets");
    documentoColecao = db.collection("documentos");

    console.log("Conectado ao DB!")
}catch(erro) {
    console.log(erro)
}

export { documentoColecao };
