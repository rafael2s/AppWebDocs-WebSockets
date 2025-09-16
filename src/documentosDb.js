import { documentoColecao } from "./dbConnect.js";

function obterDocumentos(){
    const documentos = documentoColecao.find().toArray();
    return documentos;
};

function adicionarDocumento(nome){
    const resultado = documentoColecao.insertOne({
        nome,
        texto: "",
    });
    return resultado;
}

function encontrarDocumento(nome){
    const documento = documentoColecao.findOne({
        nome: nome
    });

    return documento;
}

function atualizaDocumento(nome, texto) {
    const atulizacao = documentoColecao.updateOne({
        nome
    },{
        $set: {
            texto
        }
    });

    return atulizacao;
}

function excluirDocumento(nome){
    const resultado = documentoColecao.deleteOne({
        nome
    });
    return resultado;
}

export { encontrarDocumento, atualizaDocumento, obterDocumentos, adicionarDocumento, excluirDocumento  };