const productos = [
    { id: 1, nombre: "Laptop", precio: 3500 },
    { id: 2, nombre: "Mouse", precio: 100 },
    { id: 3, nombre: "Teclado", precio: 250 }
];

let carrito = [];

const contenedorProductos = document.getElementById("productos");
const listaCarrito = document.getElementById("carrito");
const totalElemento = document.getElementById("total");

function mostrarProductos() {

    productos.forEach(producto => {

        const div = document.createElement("div");
        div.classList.add("producto");

        div.innerHTML = `
            <h3>${producto.nombre}</h3>
            <p>Precio: Q${producto.precio}</p>
            <button onclick="agregarCarrito(${producto.id})">
            Agregar
            </button>
        `;

        contenedorProductos.appendChild(div);
    });
}

function agregarCarrito(id) {

    const producto = productos.find(p => p.id === id);
    carrito.push(producto);

    actualizarCarrito();
}

function eliminarProducto(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

function actualizarCarrito() {

    listaCarrito.innerHTML = "";

    let total = 0;

    carrito.forEach((producto, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${producto.nombre} - Q${producto.precio}
            <button onclick="eliminarProducto(${index})">
            X
            </button>
        `;

        listaCarrito.appendChild(li);

        total += producto.precio;
    });

    totalElemento.textContent = total;
}

mostrarProductos();
