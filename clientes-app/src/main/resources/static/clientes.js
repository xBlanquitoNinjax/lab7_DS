const BASE_URL = 'api/clientes';

async function cargarClientes() {
    const res = await fetch(BASE_URL);
    const data = await res.json();

    const tbody = document.getElementById('tabla-body');
    tbody.innerHTML = '';

    data.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.id}</td>
            <td>${c.nombre}</td>
            <td>${c.correo}</td>
            <td>${c.telefono}</td>
            <td>${c.direccion}</td>
            <td>
                <button onclick="editar(${c.id})">Editar</button>
                <button onclick="eliminar(${c.id})">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function editar(id) {
    const res = await fetch(`${BASE_URL}/${id}`);
    const c = await res.json();
    document.getElementById('id').value = c.id;
    document.getElementById('nombre').value = c.nombre;
    document.getElementById('correo').value = c.correo;
    document.getElementById('telefono').value = c.telefono;
    document.getElementById('direccion').value = c.direccion;
}

async function eliminar(id) {
    await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    await cargarClientes();
}

function resetForm() {
    document.getElementById('clienteForm').reset();
    document.getElementById('id').value = '';
}

document.getElementById('clienteForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('id').value;
    const payload = {
        nombre: document.getElementById('nombre').value,
        correo: document.getElementById('correo').value,
        telefono: document.getElementById('telefono').value,
        direccion: document.getElementById('direccion').value
    };

    if (id) {
        await fetch(`${BASE_URL}/${id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        });
    } else {
        await fetch(BASE_URL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(payload)
        });
    }
    resetForm();
    await cargarClientes();
});

cargarClientes();
