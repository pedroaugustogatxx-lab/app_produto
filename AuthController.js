const AuthService = require('./AuthService');
const jwt = require('jsonwebtoken');

const SECRET = '7f9e8b1d4c2a5f6e30b9d8c7a1f2e3d4b5a6c7d8e9f0a1b2c3d4e5f6g7h8i9j';

class AuthController {
    async login(req, res) {
        const { login, senha } = req.body;
        const usuario = await AuthService.validarUsuario(login, senha);

        if (usuario) {
            const token = jwt.sign(
                { id: usuario.id, perfil: usuario.perfil },
                SECRET,
                { expiresIn: '1h' }
            );
            return res.status(200).json({ id: usuario.id, login: usuario.login, perfil: usuario.perfil, token });
        }
        return res.status(401).json({ message: "Usuário ou senha inválidos" });
    }

    async cadastrar(req, res) {
        try {
            const { login, senha, perfil } = req.body;
            await AuthService.cadastrarNovoUsuario(login, senha, perfil);
            res.status(201).json({ message: "Usuário cadastrado com sucesso!" });
        } catch (error) {
            res.status(500).json({ message: "Erro ao cadastrar: " + error.message });
        }
    }

    //Listar usuários;
    async listar(req, res) {
        try {
            const usuarios = await AuthService.listarTodosUsuarios();
            res.status(200).json(usuarios);
        } catch (error) {
            res.status(500).json({ message: "Erro ao listar: " + error.message });
        }
    }

    // Atualizar usuario
    async atualizar(req, res) {
        try {
            const { id } = req.params; // O ID vem na URL: /usuarios/1
            const { login, senha, perfil } = req.body;

            const sucesso = await AuthService.atualizarUsuario(id, login, senha, perfil);

            if (sucesso) {
                res.status(200).json({ message: "Usuário atualizado com sucesso!" });
            } else {
                res.status(404).json({ message: "Usuário não encontrado." });
            }
        } catch (error) {
            res.status(500).json({ message: "Erro ao atualizar: " + error.message });
        }
    }

    async deletar(req, res) {
        try {
            const { id } = req.params; //
            const sucesso = await AuthService.excluirUsuario(id);

            if (sucesso) {
                res.status(200).json({ message: "Usuário excluído com sucesso!" });
            } else {
                res.status(404).json({ message: "Usuário não encontrado." });
            }
        } catch (error) {
            res.status(500).json({ message: "Erro ao excluir: " + error.message });
        }
    }

    verificarToken(req, res, next) {
        const token = req.headers['x-access-token'];
        if (!token) return res.status(403).json({ message: 'Token não fornecido.' });

        jwt.verify(token, SECRET, (err, decoded) => {
            if (err) return res.status(500).json({ message: 'Token inválido.' });
            req.usuarioLogado = decoded;
            next();
        });
    }

    autorizarGerente(req, res, next) {
        if (req.usuarioLogado.perfil !== 'Gerente') {
            return res.status(403).json({ message: 'Acesso restrito a Gerentes.' });
        }
        next();
    }
}

module.exports = new AuthController();