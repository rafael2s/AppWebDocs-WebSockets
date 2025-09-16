import { documentoColecao } from "./dbConnect.js";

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

export { encontrarDocumento, atualizaDocumento };