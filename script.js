const form = document.getElementById('form-producto');
const tabla = document.getElementById('lista-productos');

// 1. Función para obtener datos del servidor y mostrarlos en la tabla
async function cargarProductos() {
    try {
        const res = await fetch('/api/productos');
        const productos = await res.json();
        
        tabla.innerHTML = ''; // Limpia la tabla antes de recargar
        productos.forEach(p => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${p.id}</td>
                <td>${p.nombre}</td>
                <td>S/. ${p.precio.toFixed(2)}</td>
                <td>${p.stock}</td>
                <td>
                    <button class="btn-delete" onclick="eliminarProducto(${p.id})">Eliminar</button>
                </td>
            `;
            tabla.appendChild(row);
        });
    } catch (error) {
        console.error("Error al cargar productos:", error);
    }
}

// 2. Función para enviar (POST) un nuevo producto al inventario
form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    const nuevoProducto = {
        nombre: document.getElementById('nombre').value,
        precio: parseFloat(document.getElementById('precio').value),
        stock: parseInt(document.getElementById('stock').value)
    };

    try {
        await fetch('/api/productos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoProducto)
        });
        
        form.reset();      // Limpia los campos del formulario
        cargarProductos(); // Refresca la lista automáticamente
    } catch (error) {
        console.error("Error al guardar:", error);
    }
});

// 3. Función para borrar un producto por su ID
async function eliminarProducto(id) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
        await fetch(`/api/productos/${id}`, { method: 'DELETE' });
        cargarProductos(); // Refresca la lista después de borrar
    }
}

// Ejecución inicial al cargar la página
cargarProductos();