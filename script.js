// Mostrar más productos
let loadMoreBtn = document.querySelector('#load-more');
let currentItem = 8;

loadMoreBtn.onclick = () => {
    let boxes = [...document.querySelectorAll('.box-container .box')];
    for (let i = currentItem; i < currentItem + 4; i++) {
        if (boxes[i]) {
            boxes[i].style.display = 'inline-block';
        }
    }
    currentItem += 4;
    if (currentItem >= boxes.length) {
        loadMoreBtn.style.display = 'none';
    }
};

// ------------------ Carrito ------------------
const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');
const lista = document.querySelector('#lista-carrito');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
const totalPagar = document.getElementById('total-pagar');

cargarEventListeners();

function cargarEventListeners() {
    elementos1.addEventListener('click', comprarElemento);
    carrito.addEventListener('click', eliminarElemento);
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
}


function comprarElemento(e) {
    e.preventDefault();
    if (e.target.classList.contains('agregar-carrito')) {
        const elemento = e.target.closest('.box');

        // ✅ Cambiar el texto del botón
        e.target.textContent = '¡Ya está en el carrito!';

        // ✅ Cambiar estilo del botón (opcional)
        e.target.classList.add('seleccionado');

        // ✅ Desactivar para que no se vuelva a presionar
        e.target.disabled = true;

        leerDatosElemento(elemento);
    }
}

function leerDatosElemento(elemento) {
    const infoElemento = {
        imagen: elemento.querySelector('img').src,
        nombre: elemento.querySelector('h3').textContent,
        precio: elemento.querySelector('.precio').textContent,
        id: elemento.querySelector('a').getAttribute('data-id')
    };
    insertarCarrito(infoElemento);
}

function insertarCarrito(elemento) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td><img src="${elemento.imagen}" width="80" height="100" /></td>
        <td>${elemento.nombre}</td>
        <td>${elemento.precio}</td>
        <td><a href="#" class="borrar" data-id="${elemento.id}">X</a></td>
    `;
    lista.appendChild(row);
    actualizarContador();
    actualizarTotal();
}

function eliminarElemento(e) {
    e.preventDefault();
    if (e.target.classList.contains('borrar')) {
        const fila = e.target.closest('tr');
        const id = e.target.getAttribute('data-id');

        // ✅ Restaurar botón original
        const botones = document.querySelectorAll('.agregar-carrito');
        botones.forEach(boton => {
            if (boton.getAttribute('data-id') === id) {
                boton.textContent = 'Agregar al carrito';
                boton.classList.remove('seleccionado');
                boton.disabled = false;
            }
        });

        // ✅ Eliminar fila del carrito y actualizar total
        fila.remove();
        actualizarContador();
        actualizarTotal();
    }
}
function vaciarCarrito() {
    while (lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }
    actualizarTotal();
    actualizarContador();
    return false;
}


function actualizarTotal() {
    let total = 0;
    const filas = lista.querySelectorAll('tr');
    filas.forEach(fila => {
        const precioTexto = fila.children[2]?.textContent.replace(/[^ \d.]/g, '');
        const precio = parseFloat(precioTexto);
        if (!isNaN(precio)) {
            total += precio;
        }
    });
    totalPagar.textContent = `Total a pagar: $${total.toFixed(2)}`;
    
}

// ------------------ Buscador ------------------
document.addEventListener('DOMContentLoaded', function () {
    const inputBuscador = document.getElementById('buscar-producto');

    inputBuscador.addEventListener('input', function () {
        const filtro = inputBuscador.value.toLowerCase();
        const productos = document.querySelectorAll('.box');
        let encontrado = false;

        productos.forEach(function (producto) {
            const nombre = producto.querySelector('.nombre-producto').textContent.toLowerCase();

            if (nombre.includes(filtro)) {
                if (!encontrado && filtro.length > 2) {
                    producto.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    producto.style.border = '3px solid #ff69b4';
                    setTimeout(() => producto.style.border = '', 2000);
                    encontrado = true;
                }
                producto.style.display = 'inline-block';
            } else {
                producto.style.display = 'none';
            }
        });
    });
});

const contadorCarrito = document.getElementById('contador-carrito');

function actualizarContador() {
    const producto = lista.querySelectorAll(' tr');
    contadorCarrito.textContent = producto.length;
}



