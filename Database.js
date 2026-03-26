const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'senac',
    database: 'app_vendas',
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool;