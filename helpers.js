const fs = require('fs');
const csv = require('csv-parser');
const db = require('./src/db');
const path = require('path');

// Function that upload the CSV of the diferents entities

//1.
exports.uploadCSVTransactionType = (req, res) => {
    const filePath = path.join(__dirname, 'ExpertSoftdata.csv');
    const records = [];

    const fileStream = fs.createReadStream(filePath);

    fileStream
    .pipe(csv())
    .on('data', (row) => {
        records.push(row);
    })
    .on('end', async () => {
        try {
            for (const type of records){
                const query = `
                INSERT INTO transaction_type(type) VALUES(?)`;
                const values = [
                    type['transaction_type']
                ];
                await new Promise((resolve, reject) => {
                    db.query(query, values, (err, result) => {
                        if (err) {
                            console.error('Error al insertar transaction_type:', err);
                            return reject(err);
                        }
                        console.log(`transaction_type insertado: ID ${result.insertId}`);
                        resolve();
                    });
                });
            }
            res.json({ message: 'Datos CSV de transaction_type importados exitosamente' });
        } catch (error) {
            console.error('Error en el proceso transaction_type:', error);
            res.status(500).json({ error: 'Error al procesar el CSV de transaction_type' });
        }
    })
    .on('error', (error) => {
        console.error('Error al leer el archivo CSV de transaction_type:', error);
        res.status(500).json({ error: 'Error al leer el archivo CSV de transaction_type' });
    });
}

//2. Importar plataformas fintechs
exports.uploadCSVFintechs = (req, res) => {
    const filePath = path.join(__dirname, 'ExpertSoftdata.csv');
    const records = [];

    const fileStream = fs.createReadStream(filePath);

    fileStream
    .pipe(csv())
    .on('data', (row) => {
        records.push(row);
    })
    .on('end', async () => {
        try {
            // Usamos el campo "Plataforma Utilizada" del CSV
            for (const fintech of records){
                const query = `
                INSERT INTO fintechs(name) VALUES(?)`;
                const values = [
                    fintech['Plataforma Utilizada']
                ];
                await new Promise((resolve, reject) => {
                    db.query(query, values, (err, result) => {
                        if (err) {
                            console.error('Error al insertar fintech:', err);
                            return reject(err);
                        }
                        console.log(`Fintech insertada: ID ${result.insertId}`);
                        resolve();
                    });
                });
            }
            res.json({ message: 'Datos CSV de fintechs importados exitosamente' });
        } catch (error) {
            console.error('Error en el proceso fintechs:', error);
            res.status(500).json({ error: 'Error al procesar el CSV de fintechs' });
        }
    })
    .on('error', (error) => {
        console.error('Error al leer el archivo CSV de fintechs:', error);
        res.status(500).json({ error: 'Error al leer el archivo CSV de fintechs' });
    });
}

//3. Importar direcciones (solo shortcut)
exports.uploadCSVAddresses = (req, res) => {
    const filePath = path.join(__dirname, 'ExpertSoftdata.csv');
    const records = [];

    const fileStream = fs.createReadStream(filePath);

    fileStream
    .pipe(csv())
    .on('data', (row) => {
        records.push(row);
    })
    .on('end', async () => {
        try {
            for (const address of records){
                const query = `
                INSERT INTO addresses(shortcut) VALUES(?)`;
                const values = [
                    address['Dirección']
                ];
                await new Promise((resolve, reject) => {
                    db.query(query, values, (err, result) => {
                        if (err) {
                            console.error('Error al insertar address:', err);
                            return reject(err);
                        }
                        console.log(`Address insertada: ID ${result.insertId}`);
                        resolve();
                    });
                });
            }
            res.json({ message: 'Datos CSV de addresses importados exitosamente' });
        } catch (error) {
            console.error('Error en el proceso addresses:', error);
            res.status(500).json({ error: 'Error al procesar el CSV de addresses' });
        }
    })
    .on('error', (error) => {
        console.error('Error al leer el archivo CSV de addresses:', error);
        res.status(500).json({ error: 'Error al leer el archivo CSV de addresses' });
    });
}

//4. Importar clientes (con id_address correcto)
exports.uploadCSVClients = (req, res) => {
    const filePath = path.join(__dirname, 'ExpertSoftdata.csv');
    const records = [];

    const fileStream = fs.createReadStream(filePath);

    fileStream
    .pipe(csv())
    .on('data', (row) => {
        records.push(row);
    })
    .on('end', async () => {
        try {
            for (const client of records){
                // Buscar id_address usando el campo shortcut (Dirección)
                const id_address = await new Promise((resolve, reject) => {
                    db.query('SELECT id_address FROM addresses WHERE shortcut = ?', [client['Dirección']], (err, results) => {
                        if (err) return reject(err);
                        resolve(results[0] ? results[0].id_address : null);
                    });
                });
                const query = `
                INSERT INTO clients(fullname, PIN, telephone_number, id_address) VALUES(?,?,?,?)`;
                const values = [
                    client['Nombre del Cliente'],
                    client['Número de Identificación'],
                    client['Teléfono'],
                    id_address
                ];
                await new Promise((resolve, reject) => {
                    db.query(query, values, (err, result) => {
                        if (err) {
                            console.error('Error al insertar client:', err);
                            return reject(err);
                        }
                        console.log(`Cliente insertado: ID ${result.insertId}`);
                        resolve();
                    });
                });
            }
            res.json({ message: 'Datos CSV de clients importados exitosamente' });
        } catch (error) {
            console.error('Error en el proceso clients:', error);
            res.status(500).json({ error: 'Error al procesar el CSV de clients' });
        }
    })
    .on('error', (error) => {
        console.error('Error al leer el archivo CSV de clients:', error);
        res.status(500).json({ error: 'Error al leer el archivo CSV de clients' });
    });
}

//5. Importar checks
exports.uploadCSVChecks = (req, res) => {
    const filePath = path.join(__dirname, 'ExpertSoftdata.csv');
    const records = [];

    const fileStream = fs.createReadStream(filePath);

    fileStream
    .pipe(csv())
    .on('data', (row) => {
        records.push(row);
    })
    .on('end', async () => {
        try {
            for (const check of records){
                const query = `
                INSERT INTO checks(check_number, checked_period, amount_checked, amount_paid) VALUES(?,?,?,?)`;
                const values = [
                    check['Número de Factura'],
                    check['Periodo de Facturación'],
                    check['Monto Facturado'],
                    check['Monto Pagado']
                ];
                await new Promise((resolve, reject) => {
                    db.query(query, values, (err, result) => {
                        if (err) {
                            console.error('Error al insertar check:', err);
                            return reject(err);
                        }
                        console.log(`Check insertado: ID ${result.insertId}`);
                        resolve();
                    });
                });
            }
            res.json({ message: 'Datos CSV de checks importados exitosamente' });
        } catch (error) {
            console.error('Error en el proceso checks:', error);
            res.status(500).json({ error: 'Error al procesar el CSV de checks' });
        }
    })
    .on('error', (error) => {
        console.error('Error al leer el archivo CSV de checks:', error);
        res.status(500).json({ error: 'Error al leer el archivo CSV de checks' });
    });
}

//6. Importar transacciones resolviendo claves foráneas
exports.uploadCSVTransactions = (req, res) => {
    const filePath = path.join(__dirname, 'ExpertSoftdata.csv');
    const records = [];

    const fileStream = fs.createReadStream(filePath);

    fileStream
    .pipe(csv())
    .on('data', (row) => {
        records.push(row);
    })
    .on('end', async () => {
        try {
            // Limpiar la tabla de transacciones antes de importar para evitar duplicados
            await new Promise((resolve, reject) => {
                db.query('DELETE FROM transactions', (err) => {
                    if (err) return reject(err);
                    resolve();
                });
            });
            for (const trx of records) {
                // Buscar IDs de claves foráneas usando los nombres exactos del CSV
                const id_transaction_type = await new Promise((resolve, reject) => {
                    db.query('SELECT id_transaction_type FROM transaction_type WHERE type = ?', [trx['transaction_type'] || trx['transaction_type'.trim()]], (err, results) => {
                        if (err) return reject(err);
                        resolve(results[0] ? results[0].id_transaction_type : null);
                    });
                });
                const id_fintech_platform = await new Promise((resolve, reject) => {
                    db.query('SELECT id_fintech_platform FROM fintechs WHERE name = ?', [trx['Plataforma Utilizada']], (err, results) => {
                        if (err) return reject(err);
                        resolve(results[0] ? results[0].id_fintech_platform : null);
                    });
                });
                const id_client = await new Promise((resolve, reject) => {
                    db.query('SELECT id_client FROM clients WHERE fullname = ? AND PIN = ?', [trx['Nombre del Cliente'], trx['Número de Identificación']], (err, results) => {
                        if (err) return reject(err);
                        resolve(results[0] ? results[0].id_client : null);
                    });
                });
                const id_check = await new Promise((resolve, reject) => {
                    db.query('SELECT id_check FROM checks WHERE check_number = ?', [trx['Número de Factura']], (err, results) => {
                        if (err) return reject(err);
                        resolve(results[0] ? results[0].id_check : null);
                    });
                });

                const query = `
                INSERT INTO transactions(date_time, amount, state, id_transaction_type, id_fintech_platform, id_client, id_check)
                VALUES (?, ?, ?, ?, ?, ?, ?)`;
                const values = [
                    trx['date_time'] || trx['date_time'.trim()],
                    trx['amount'] || trx['amount'.trim()],
                    trx['state'] || trx['state'.trim()],
                    id_transaction_type,
                    id_fintech_platform,
                    id_client,
                    id_check
                ];
                await new Promise((resolve, reject) => {
                    db.query(query, values, (err, result) => {
                        if (err) {
                            console.error('Error al insertar transaction:', err);
                            return reject(err);
                        }
                        console.log(`Transaction insertada: ID ${result.insertId}`);
                        resolve();
                    });
                });
            }
            res.json({ message: 'Datos CSV de transactions importados exitosamente' });
        } catch (error) {
            console.error('Error en el proceso transactions:', error);
            res.status(500).json({ error: 'Error al procesar el CSV de transactions' });
        }
    })
    .on('error', (error) => {
        console.error('Error al leer el archivo CSV de transactions:', error);
        res.status(500).json({ error: 'Error al leer el archivo CSV de transactions' });
    });
}