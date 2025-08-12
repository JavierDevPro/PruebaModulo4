// main.js adaptado para mostrar la tabla de transacciones y manejar la importación CSV
document.addEventListener('DOMContentLoaded', () => {
    cargarTransacciones();
    const importBtn = document.getElementById('importBtn');
    if (importBtn) {
        importBtn.addEventListener('click', () => {
            fetch('/uploadTransactions', { method: 'POST' })
                .then(res => {
                    if (!res.ok) throw new Error('Error al importar CSV');
                    return res.json();
                })
                .then(() => {
                    cargarTransacciones();
                    alert('Importación exitosa');
                })
                .catch(() => {
                    alert('Error al importar CSV');
                });
        });
    }
});

function cargarTransacciones() {
    fetch('/transactions_full')
        .then(res => res.json())
        .then(data => {
            const tbody = document.getElementById('transactions-tbody');
            if (!tbody) return;
            tbody.innerHTML = '';
            data.forEach(row => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${row.id_transaction || ''}</td>
                    <td>${row.date_time || ''}</td>
                    <td>${row.amount || ''}</td>
                    <td>${row.state || ''}</td>
                    <td>${row.transaction_type || ''}</td>
                    <td>${row.client_name || ''}</td>
                    <td>${row.PIN || ''}</td>
                    <td>${row.telephone_number || ''}</td>
                    <td>${row.address || ''}</td>
                    <td>${row.fintech_name || ''}</td>
                    <td>${row.check_number || ''}</td>
                    <td>${row.checked_period || ''}</td>
                    <td>${row.amount_checked || ''}</td>
                    <td>${row.amount_paid || ''}</td>
                    <td><button class="btn btn-sm btn-warning" onclick="editarTransaccion('${row.id_transaction}')">Editar</button></td>
                    <td><button class="btn btn-sm btn-danger" onclick="eliminarTransaccion('${row.id_transaction}')">Eliminar</button></td>
                `;
                tbody.appendChild(tr);
            });
        })
        .catch(err => {
            alert('Error al cargar transacciones');
        });
}

// Funciones CRUD (solo placeholders, debes implementar la lógica real)
function editarTransaccion(id) {
    alert('Funcionalidad de edición no implementada. ID: ' + id);
}

function eliminarTransaccion(id) {
    if (confirm('¿Seguro que deseas eliminar la transacción ' + id + '?')) {
        fetch('/transactions/' + id, { method: 'DELETE' })
            .then(res => {
                if (!res.ok) throw new Error('Error al eliminar');
                cargarTransacciones();
            })
            .catch(() => alert('Error al eliminar la transacción.'));
    }
}