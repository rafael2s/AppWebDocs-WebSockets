import { alertarERedirecionar, atualizaTextoEditor } from "./documento.js";

const socket = io("/usuarios", {
    auth: {
        token:obterCookie("tokenJwt"),
    }
});

socket.on("connect_error", (erro) => {
    alert(erro);
    window.location.href = "/login/index.html";
});

function selecionarDocumento(nome){
    socket.emit("selecionar_documento",nome, (texto) => {
        atualizaTextoEditor(texto);
    } )
};

socket.on("usuario_ja_no_documento", () => {
    alert("Documento já aberto em outra página.");
    window.location.href = "/";
})

function emitirTextoEditor(dados) {
    socket.emit("texto_editor", dados);
}

socket.on("texto_documento", (texto) =>{
    atualizaTextoEditor(texto);
})

function emitirExcluirDocumento(nome){
    socket.emit("excluir_documento", nome)
}

socket.on("excluir_documento_sucesso", (nome) => {
    alertarERedirecionar(nome);
});

export { emitirTextoEditor, selecionarDocumento, emitirExcluirDocumento };