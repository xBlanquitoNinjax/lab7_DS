const BASE_URL = 'api/proveedores';

async function cargarProveedores() {
    const res = await fetch(BASE_URL);
    const data = await res.json();
    const tbody = document.getElementById('tabla-body');
    tbody.innerHTML = '';

    data.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${p.id}</td>
          <td>${p.nombre}</td>
          <td>${p.contacto}</td>
          <td>${p.telefono}</td>
          <td>${p.direccion}</td>
          <td>${p.ruc}</td>
          <td>
            <button onclick="editar(${p.id})">Editar</button>
            <button onclick="eliminar(${p.id})">Eliminar</button>
          </td>
        `;
        tbody.appendChild(tr);
    });
}

async function editar(id) {
    const res = await fetch(`${BASE_URL}/${id}`);
    const p = await res.json();
    document.getElementById('id').value = p.id;
    document.getElementById('nombre').value = p.nombre;
    document.getElementById('contacto').value = p.contacto;
    document.getElementById('telefono').value = p.telefono;
    document.getElementById('direccion').value = p.direccion;
    document.getElementById('ruc').value = p.ruc;
}

async function eliminar(id) {
    await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    await cargarProveedores();
}

function resetForm() {
    document.getElementById('provForm').reset();
    document.getElementById('id').value = '';
}

document.getElementById('provForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('id').value;
    const payload = {
        nombre: document.getElementById('nombre').value,
        contacto: document.getElementById('contacto').value,
        telefono: document.getElementById('telefono').value,
        direccion: document.getElementById('direccion').value,
        ruc: document.getElementById('ruc').value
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
    await cargarProveedores();
});

cargarProveedores();
