const db = require('./Database');

class UsuarioRepository {
    async buscarPorLogin(login) {
        const sql = "SELECT * FROM usuarios WHERE login = ?";
        const [rows] = await db.execute(sql, [login]);
        return rows[0];
    }

    async salvar(login, senhaHash, perfil) {
        const sql = "INSERT INTO usuarios (login, senha, perfil) VALUES (?, ?, ?)";
        const [result] = await db.execute(sql, [login, senhaHash, perfil]);
        return result.insertId;
    }

    // Novo método para buscar todos os usuários
    async listarTodos() {
        const sql = "SELECT id, login, perfil FROM usuarios WHERE id <> 1";
        const [rows] = await db.execute(sql);
        return rows; // Retorna array de objetos
    }

    async atualizar(id, login, senhaHash, perfil) {
        const sql = "UPDATE usuarios SET login = ?, senha = ?, perfil = ? WHERE id = ?";
        const [result] = await db.execute(sql, [login, senhaHash, perfil, id]);
        return result.affectedRows > 0; // Retorna true se algum registro foi alterado
    }

    async excluir(id) {
        const sql = "DELETE FROM usuarios WHERE id = ?";
        const [result] = await db.execute(sql, [id]);
        return result.affectedRows > 0; // Retorna true se um registro foi removido
    }

}

module.exports = new UsuarioRepository();