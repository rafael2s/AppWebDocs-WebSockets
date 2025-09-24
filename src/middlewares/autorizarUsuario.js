import jwt from "jsonwebtoken";

function autorizarUsuario(socket, next) {
    const tokenJwt = socket.handshake.auth.token;

    try{
        const payloadTOken = jwt.verify(tokenJwt, process.env.SEGREDO_JWT);

        socket.emit("autorizacao_sucesso", payloadTOken);

        next();
    } catch(erro) {
        next(erro);
    }

}

export default autorizarUsuario;