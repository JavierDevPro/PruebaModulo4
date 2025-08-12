// Endpoint para importar todas las tablas en orden correcto desde el CSV
app.post('/importAll', async (req, res) => {
    try {
        // Importar en orden correcto
        await new Promise((resolve, reject) => helpers.uploadCSVTransactionType(req, { json: resolve, status: () => ({ json: reject }) }));
        await new Promise((resolve, reject) => helpers.uploadCSVFintechs(req, { json: resolve, status: () => ({ json: reject }) }));
        await new Promise((resolve, reject) => helpers.uploadCSVAddresses(req, { json: resolve, status: () => ({ json: reject }) }));
        await new Promise((resolve, reject) => helpers.uploadCSVClients(req, { json: resolve, status: () => ({ json: reject }) }));
        await new Promise((resolve, reject) => helpers.uploadCSVChecks(req, { json: resolve, status: () => ({ json: reject }) }));
        await new Promise((resolve, reject) => helpers.uploadCSVTransactions(req, { json: resolve, status: () => ({ json: reject }) }));
        res.json({ message: 'Importación completa de todas las tablas exitosa.' });
    } catch (error) {
        res.status(500).json({ error: 'Error en la importación completa', details: error });
    }
});
const express = require('express');
const cors = require('cors');
const app = express();
const helpers = require('./helpers');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Endpoints CSV

//1.
app.post('/uploadTransactions', (req, res) => {
    helpers.uploadCSVTransactions(req, res)
});


// --- CRUD endpoints for 'clients' table ---

const db = require('./src/db');

// Get all clients
// Returns all clients from the database
app.get('/clients', (req, res) => {
    const query = 'SELECT * FROM clients';
    db.query(query, (err, results) => {
        if (err) {
            console.error('ERROR: could not get clients', err.message);
            return res.status(500).json({ error: 'Could not get clients', details: err.message });
        }
        res.json(results);
    });
});

// Create a new client
// Expects: fullname, PIN, telephone_number, id_address in req.body
app.post('/clients', (req, res) => {
    const { fullname, PIN, telephone_number, id_address } = req.body;
    const query = 'INSERT INTO clients (fullname, PIN, telephone_number, id_address) VALUES (?, ?, ?, ?)';
    const values = [fullname, PIN, telephone_number, id_address];
    db.query(query, values, (err, dbRes) => {
        if (err) {
            console.error('ERROR: could not create client', err.message);
            return res.status(500).json({ error: 'Could not create client', details: err.message });
        }
        res.status(201).json({ id_client: dbRes.insertId });
    });
});

// Update a client by id
// Expects: fullname, PIN, telephone_number, id_address in req.body
app.put('/clients/:id', (req, res) => {
    const id = req.params.id;
    const { fullname, PIN, telephone_number, id_address } = req.body;
    const query = 'UPDATE clients SET fullname = ?, PIN = ?, telephone_number = ?, id_address = ? WHERE id_client = ?';
    const values = [fullname, PIN, telephone_number, id_address, id];
    db.query(query, values, (err, dbRes) => {
        if (err) {
            console.error('ERROR: could not update client', err.message);
            return res.status(500).json({ error: 'Could not update client', details: err.message });
        }
        if (dbRes.affectedRows === 0) {
            return res.status(404).json({ error: 'Client not found' });
        }
        res.json({ message: 'Client updated successfully' });
    });
});

// Delete a client by id
app.delete('/clients/:id', (req, res) => {
    const id = req.params.id;
    const query = 'DELETE FROM clients WHERE id_client = ?';
    db.query(query, [id], (err, dbRes) => {
        if (err) {
            console.error('ERROR: could not delete client', err.message);
            return res.status(500).json({ error: 'Could not delete client', details: err.message });
        }
        if (dbRes.affectedRows === 0) {
            return res.status(404).json({ error: 'Client not found' });
        }
        res.json({ message: 'Client deleted successfully' });
    });
});

// --- CRUD endpoints for 'addresses' table ---
// Get all addresses
app.get('/addresses', (req, res) => {
    const query = 'SELECT * FROM addresses';
    db.query(query, (err, results) => {
        if (err) {
            console.error('ERROR: could not get addresses', err.message);
            return res.status(500).json({ error: 'Could not get addresses', details: err.message });
        }
        res.json(results);
    });
});
// Create address
app.post('/addresses', (req, res) => {
    const { street, postal_code, avenue, apartment_or_number, shortcut } = req.body;
    const query = 'INSERT INTO addresses (street, postal_code, avenue, apartment_or_number, shortcut) VALUES (?, ?, ?, ?, ?)';
    const values = [street, postal_code, avenue, apartment_or_number, shortcut];
    db.query(query, values, (err, dbRes) => {
        if (err) {
            console.error('ERROR: could not create address', err.message);
            return res.status(500).json({ error: 'Could not create address', details: err.message });
        }
        res.status(201).json({ id_address: dbRes.insertId });
    });
});
// Update address
app.put('/addresses/:id', (req, res) => {
    const id = req.params.id;
    const { street, postal_code, avenue, apartment_or_number, shortcut } = req.body;
    const query = 'UPDATE addresses SET street=?, postal_code=?, avenue=?, apartment_or_number=?, shortcut=? WHERE id_address=?';
    const values = [street, postal_code, avenue, apartment_or_number, shortcut, id];
    db.query(query, values, (err, dbRes) => {
        if (err) {
            console.error('ERROR: could not update address', err.message);
            return res.status(500).json({ error: 'Could not update address', details: err.message });
        }
        if (dbRes.affectedRows === 0) {
            return res.status(404).json({ error: 'Address not found' });
        }
        res.json({ message: 'Address updated successfully' });
    });
});
// Delete address
app.delete('/addresses/:id', (req, res) => {
    const id = req.params.id;
    const query = 'DELETE FROM addresses WHERE id_address = ?';
    db.query(query, [id], (err, dbRes) => {
        if (err) {
            console.error('ERROR: could not delete address', err.message);
            return res.status(500).json({ error: 'Could not delete address', details: err.message });
        }
        if (dbRes.affectedRows === 0) {
            return res.status(404).json({ error: 'Address not found' });
        }
        res.json({ message: 'Address deleted successfully' });
    });
});

// --- CRUD endpoints for 'fintechs' table ---
app.get('/fintechs', (req, res) => {
    db.query('SELECT * FROM fintechs', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});
app.post('/fintechs', (req, res) => {
    const { name } = req.body;
    db.query('INSERT INTO fintechs (name) VALUES (?)', [name], (err, dbRes) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id_fintech_platform: dbRes.insertId });
    });
});
app.put('/fintechs/:id', (req, res) => {
    const id = req.params.id;
    const { name } = req.body;
    db.query('UPDATE fintechs SET name = ? WHERE id_fintech_platform = ?', [name, id], (err, dbRes) => {
        if (err) return res.status(500).json({ error: err.message });
        if (dbRes.affectedRows === 0) return res.status(404).json({ error: 'Fintech not found' });
        res.json({ message: 'Fintech updated successfully' });
    });
});
app.delete('/fintechs/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM fintechs WHERE id_fintech_platform = ?', [id], (err, dbRes) => {
        if (err) return res.status(500).json({ error: err.message });
        if (dbRes.affectedRows === 0) return res.status(404).json({ error: 'Fintech not found' });
        res.json({ message: 'Fintech deleted successfully' });
    });
});

// --- CRUD endpoints for 'transaction_type' table ---
app.get('/transaction_types', (req, res) => {
    db.query('SELECT * FROM transaction_type', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});
app.post('/transaction_types', (req, res) => {
    const { type } = req.body;
    db.query('INSERT INTO transaction_type (type) VALUES (?)', [type], (err, dbRes) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id_transaction_type: dbRes.insertId });
    });
});
app.put('/transaction_types/:id', (req, res) => {
    const id = req.params.id;
    const { type } = req.body;
    db.query('UPDATE transaction_type SET type = ? WHERE id_transaction_type = ?', [type, id], (err, dbRes) => {
        if (err) return res.status(500).json({ error: err.message });
        if (dbRes.affectedRows === 0) return res.status(404).json({ error: 'Transaction type not found' });
        res.json({ message: 'Transaction type updated successfully' });
    });
});
app.delete('/transaction_types/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM transaction_type WHERE id_transaction_type = ?', [id], (err, dbRes) => {
        if (err) return res.status(500).json({ error: err.message });
        if (dbRes.affectedRows === 0) return res.status(404).json({ error: 'Transaction type not found' });
        res.json({ message: 'Transaction type deleted successfully' });
    });
});

// --- CRUD endpoints for 'checks' table ---
app.get('/checks', (req, res) => {
    db.query('SELECT * FROM checks', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});
app.post('/checks', (req, res) => {
    const { check_number, checked_period, amount_checked, amount_paid } = req.body;
    db.query('INSERT INTO checks (check_number, checked_period, amount_checked, amount_paid) VALUES (?, ?, ?, ?)', [check_number, checked_period, amount_checked, amount_paid], (err, dbRes) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id_check: dbRes.insertId });
    });
});
app.put('/checks/:id', (req, res) => {
    const id = req.params.id;
    const { check_number, checked_period, amount_checked, amount_paid } = req.body;
    db.query('UPDATE checks SET check_number=?, checked_period=?, amount_checked=?, amount_paid=? WHERE id_check=?', [check_number, checked_period, amount_checked, amount_paid, id], (err, dbRes) => {
        if (err) return res.status(500).json({ error: err.message });
        if (dbRes.affectedRows === 0) return res.status(404).json({ error: 'Check not found' });
        res.json({ message: 'Check updated successfully' });
    });
});
app.delete('/checks/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM checks WHERE id_check = ?', [id], (err, dbRes) => {
        if (err) return res.status(500).json({ error: err.message });
        if (dbRes.affectedRows === 0) return res.status(404).json({ error: 'Check not found' });
        res.json({ message: 'Check deleted successfully' });
    });
});

// --- Unified endpoint to get all transactions with related data (JOINs) ---
// This endpoint returns all transactions with all related info from clients, addresses, fintechs, transaction_type, and checks
app.get('/transactions_full', (req, res) => {
    const query = `
        SELECT t.id_transaction, t.date_time, t.amount, t.state,
               tt.type AS transaction_type,
               c.fullname AS client_name, c.PIN, c.telephone_number,
               a.shortcut AS address,
               f.name AS fintech_name,
               ch.check_number, ch.checked_period, ch.amount_checked, ch.amount_paid
        FROM transactions t
        LEFT JOIN transaction_type tt ON t.id_transaction_type = tt.id_transaction_type
        LEFT JOIN clients c ON t.id_client = c.id_client
        LEFT JOIN addresses a ON c.id_address = a.id_address
        LEFT JOIN fintechs f ON t.id_fintech_platform = f.id_fintech_platform
        LEFT JOIN checks ch ON t.id_check = ch.id_check
    `;
    db.query(query, (err, results) => {
        if (err) {
            console.error('ERROR: could not get transactions_full', err.message);
            return res.status(500).json({ error: 'Could not get transactions_full', details: err.message });
        }
        res.json(results);
    });
});

// APP PORT:
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});