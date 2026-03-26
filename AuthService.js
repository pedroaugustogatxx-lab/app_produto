const UsuarioRepository = require('./UsuarioRepository');
const bcrypt = require('bcrypt');

class AuthService {
    async validarUsuario(login, senhaPura) {
        const usuario = await UsuarioRepository.buscarPorLogin(login);
        if (usuario) {
            const senhaValida = await bcrypt.compare(senhaPura, usuario.senha);
            if (senhaValida) return usuario;
        }
        return null;
    }

    async cadastrarNovoUsuario(login, senhaPura, perfil) {
        const hash = await bcrypt.hash(senhaPura, 10);
        return await UsuarioRepository.salvar(login, hash, perfil);
    }

    async listarTodosUsuarios() {
        return await UsuarioRepository.listarTodos();
    }

    async atualizarUsuario(id, login, senhaPura, perfil) {
        // Criptografa a nova senha antes de mandar para o banco
        const hash = await bcrypt.hash(senhaPura, 10);
        return await UsuarioRepository.atualizar(id, login, hash, perfil);
    }

    async excluirUsuario(id) {
        return await UsuarioRepository.excluir(id); //
    }
}

module.exports = new AuthService();