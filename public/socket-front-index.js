import { inserirLinkDocumento } from "./index.js";
import { obterCookie } from "./utils/cookies.js";

const socket = io("/usuarios", {
    auth: {
        token:obterCookie("tokenJwt"),
    }
});

socket.on("connect_error", (erro) => {
    alert(erro);
    window.location.href = "/login/index.html";
})

socket.emit("obter_documento", (documentos) => {
    documentos.forEach((documento) => {
        inserirLinkDocumento(documento.nome);
    })
});

function emitirAdicionarDocumento(nome){
    socket.emit("adicionar_documento", nome);
};

socket.on("adicionar_documento_interface", (nome) => {
    inserirLinkDocumento(nome);
})

socket.on("documento_existente", (nome) => {
    alert(`O documento ${nome} já existe!`);
})

export { emitirAdicionarDocumento };
