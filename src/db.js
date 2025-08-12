const mysql = require('mysql2');

// Configuración de la base de datos
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'td_Javier_Narvaez_Hopper'
});

// Conexión a la base de datos
db.connect(err => {
    if (err) {
        console.error('ERROR al conectar a MySQL:', err);
        return;
    }
    console.log('Conectado a la base de datos');
});

module.exports = db;