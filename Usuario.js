class Usuario {
    constructor(id, login, senha, perfil) {
        this.id = id;
        this.login = login;
        this.senha = senha; // Hash bcrypt
        this.perfil = perfil;
    }
}

module.exports = Usuario;