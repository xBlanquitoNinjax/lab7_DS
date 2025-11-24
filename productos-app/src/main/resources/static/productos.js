const BASE_URL = 'api/productos';

async function cargarProductos() {
    const res = await fetch(BASE_URL);
    const data = await res.json();
    const tbody = document.getElementById('tabla-body');
    tbody.innerHTML = '';

    data.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${p.id}</td>
          <td>${p.nombre}</td>
          <td>${p.precio}</td>
          <td>${p.categoria}</td>
          <td>${p.stock}</td>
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
    document.getElementById('precio').value = p.precio;
    document.getElementById('categoria').value = p.categoria;
    document.getElementById('stock').value = p.stock;
}

async function eliminar(id) {
    await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    await cargarProductos();
}

function resetForm() {
    document.getElementById('prodForm').reset();
    document.getElementById('id').value = '';
}

document.getElementById('prodForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('id').value;
    const payload = {
        nombre: document.getElementById('nombre').value,
        precio: parseFloat(document.getElementById('precio').value),
        categoria: document.getElementById('categoria').value,
        stock: parseInt(document.getElementById('stock').value || '0')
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
    await cargarProductos();
});

cargarProductos();
