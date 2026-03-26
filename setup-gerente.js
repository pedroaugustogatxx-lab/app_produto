const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

class GerenteService {
    constructor() {
        this.config = {
            host: 'localhost',
            port: 3306,
            user: 'root',      // Usuário padrão do MySQL
            password: 'senac', // Senha definida por você
            database: 'app_vendas'
        };
        this.saltRounds = 10;
    }

    async cadastrar(login, senhaPura) {
        let conexao;
        try {
            // 1. Criptografia da senha (Melhor lugar: API/Aplicação)
            console.log(`... Gerando hash de segurança para o usuário: ${login}`);
            const senhaCriptografada = await bcrypt.hash(senhaPura, this.saltRounds);

            // 2. Conexão com o Banco
            conexao = await mysql.createConnection(this.config);
            
            // 3. Inserção
            const sql = "INSERT INTO usuarios (login, senha, perfil) VALUES (?, ?, 'Gerente')";
            const [result] = await conexao.execute(sql, [login, senhaCriptografada]);

            console.log(`\nSUCESSO: Gerente cadastrado com ID: ${result.insertId}`);
            console.log(`Senha armazenada como hash: ${senhaCriptografada.substring(0, 20)}...`);
            
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                console.error(`\nERRO: O login '${login}' já está em uso.`);
            } else {
                console.error("\nERRO DE CONEXÃO/SQL:", error.message);
            }
        } finally {
            if (conexao) await conexao.end();
        }
    }
}

// --- Lógica de Execução via Linha de Comando ---

const args = process.argv.slice(2);

if (args.length < 2) {
    console.log("\nUso incorreto do script!");
    console.log("Comando: node setup-gerente.js <login> <senha>");
    console.log("Exemplo: node setup-gerente.js admin_master senac2024\n");
    process.exit(1);
}

const [login, senha] = args;
const service = new GerenteService();

service.cadastrar(login, senha);