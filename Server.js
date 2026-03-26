const express = require('express');
const AuthController = require('./AuthController');

const app = express();
app.use(express.json());

app.post('/login', (req, res) => AuthController.login(req, res));

// Rota de Cadastro
app.post('/cadastro-usuarios',
    AuthController.verificarToken,
    AuthController.autorizarGerente,
    (req, res) => AuthController.cadastrar(req, res)
);

// NOVA ROTA: Listar Usuários
app.get('/usuarios',
    AuthController.verificarToken,
    AuthController.autorizarGerente,
    (req, res) => AuthController.listar(req, res)
);

// --- NOVO ENDPOINT DE ATUALIZAÇÃO ---
app.put('/usuarios/:id',
    AuthController.verificarToken,
    AuthController.autorizarGerente,
    (req, res) => AuthController.atualizar(req, res)
);

// Rota de Exclusão (Protegida: apenas Gerentes)
app.delete('/usuarios/:id',
    AuthController.verificarToken,
    AuthController.autorizarGerente,
    (req, res) => AuthController.deletar(req, res) //
);

app.listen(3000, '0.0.0.0', () => {
    console.log("Servidor rodando na porta 3000");
});