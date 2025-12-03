// 
// JAVASCRIPT PARA LA TIENDA MUEVE MUEVE
// Maneja la lógica de productos, carrito y interactividad
//

// DATOS DE LOS PRODUCTOS - Usando tus imágenes reales
const productos = [
    {
        id: 1,
        nombre: "All my homies are cetaceos",
        categoria: "Arte Abstracto",
        precio: 15000,
        imagen: "assets/img/IMG_20251022_230338_552.jpg",
        descripcion: "AI y Didac, una locura."
    },
    {
        id: 2,
        nombre: "Ritmo Digital",
        categoria: "Geometría Sagrada",
        precio: 15000,
        imagen: "assets/img/Selection.png",
        descripcion: "Todos los Mueve comulgando en paz."
    },
    {
        id: 3,
        nombre: "Poster Mueve Mueve",
        categoria: "Arte Espacial",
        precio: 15000,
        imagen: "assets/img/MM sticker rectangular1.png",
        descripcion: "Crudo y sencillo."
    },
    {
        id: 4,
        nombre: "Eco Urbano",
        categoria: "MKT Guerrilla",
        precio: 15000,
        imagen: "assets/img/muevemueve-8.png",
        descripcion: "No nos cansaremos hasta tomarnos todas las calles."
    }
];

// CARRITO - Manejo del estado global
// localStorage permite guardar datos en el navegador del usuario
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// FUNCIONES PRINCIPALES

// Función para agregar productos al carrito
function agregarAlCarrito(productoId) {
    const producto = productos.find(p => p.id === productoId);
    
    if (producto) {
        // Verificar si el producto ya está en el carrito
        const itemExistente = carrito.find(item => item.id === productoId);
        
        if (itemExistente) {
            itemExistente.cantidad += 1;
        } else {
            carrito.push({
                ...producto,
                cantidad: 1
            });
        }
        
        // Guardar en localStorage para persistencia
        localStorage.setItem('carrito', JSON.stringify(carrito));
        
        // Actualizar contador
        actualizarContadorCarrito();
        
        // Mostrar notificación
        mostrarNotificacion(`"${producto.nombre}" agregado al carrito`);
    }
}

// Función para remover productos del carrito
function removerDelCarrito(productoId) {
    carrito = carrito.filter(item => item.id !== productoId);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContadorCarrito();
    
    // Si estamos en la página del carrito, actualizar la vista
    if (window.location.pathname.includes('carrito.html')) {
        mostrarItemsCarrito();
    }
}

// Función para actualizar cantidad en el carrito
function actualizarCantidad(productoId, cambio) {
    const producto = carrito.find(item => item.id === productoId);
    
    if (producto) {
        producto.cantidad += cambio;
        
        if (producto.cantidad <= 0) {
            removerDelCarrito(productoId);
        } else {
            localStorage.setItem('carrito', JSON.stringify(carrito));
            
            if (window.location.pathname.includes('carrito.html')) {
                mostrarItemsCarrito();
            }
            actualizarContadorCarrito();
        }
    }
}

// Función para mostrar items del carrito
function mostrarItemsCarrito() {
    const cartContainer = document.getElementById('cart-items');
    const totalElement = document.getElementById('cart-total');
    const subtotalElement = document.getElementById('subtotal');
    
    if (!cartContainer) return;
    
    if (carrito.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <div class="display-1">🛒</div>
                <h3>Tu carrito está vacío</h3>
                <p class="text-muted">Agrega algunos productos increíbles de Mueve Mueve</p>
                <a href="index.html" class="btn btn-primary mt-3">Descubrir Productos</a>
            </div>
        `;
        if (totalElement) totalElement.textContent = '0';
        if (subtotalElement) subtotalElement.textContent = '0';
        return;
    }
    
    let total = 0;
    let html = '';
    
    carrito.forEach(item => {
        const itemTotal = item.precio * item.cantidad;
        total += itemTotal;
        
        html += `
            <div class="card cart-item">
                <div class="card-body">
                    <div class="row align-items-center">
                        <div class="col-md-2">
                            <img src="${item.imagen}" class="img-fluid rounded" alt="${item.nombre}">
                        </div>
                        <div class="col-md-4">
                            <h5 class="card-title">${item.nombre}</h5>
                            <p class="card-text text-muted">${item.categoria}</p>
                        </div>
                        <div class="col-md-2 text-center">
                            <span class="h5">$${item.precio.toLocaleString()}</span>
                        </div>
                        <div class="col-md-2">
                            <div class="quantity-controls justify-content-center">
                                <button class="btn btn-outline-secondary" onclick="actualizarCantidad(${item.id}, -1)">-</button>
                                <span class="mx-3 fw-bold">${item.cantidad}</span>
                                <button class="btn btn-outline-secondary" onclick="actualizarCantidad(${item.id}, 1)">+</button>
                            </div>
                        </div>
                        <div class="col-md-2 text-end">
                            <span class="h5 text-primary">$${itemTotal.toLocaleString()}</span>
                            <button class="btn btn-danger btn-sm ms-2" onclick="removerDelCarrito(${item.id})">
                                🗑️
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartContainer.innerHTML = html;
    
    if (totalElement) totalElement.textContent = total.toLocaleString();
    if (subtotalElement) subtotalElement.textContent = total.toLocaleString();
}

// Función para actualizar el contador del carrito
function actualizarContadorCarrito() {
    const countElements = document.querySelectorAll('#cart-count');
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    
    countElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'alert alert-success position-fixed';
    notification.style.cssText = `
        top: 100px;
        right: 20px;
        z-index: 1050;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <span class="me-2">✅</span>
            <span>${mensaje}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Función para cargar detalles del producto
function cargarDetallesProducto() {
    if (!window.location.pathname.includes('producto.html')) return;
    
    // Obtener ID del producto de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const productoId = parseInt(urlParams.get('id'));
    
    const producto = productos.find(p => p.id === productoId);
    
    if (producto) {
        // Actualizar elementos de la página
        document.getElementById('producto-titulo').textContent = producto.nombre;
        document.getElementById('producto-categoria').textContent = producto.categoria;
        document.getElementById('producto-descripcion').textContent = producto.descripcion;
        document.getElementById('producto-imagen').src = producto.imagen;
        document.getElementById('producto-imagen').alt = producto.nombre;
        
        // Configurar botón de agregar al carrito
        document.getElementById('agregar-carrito').onclick = () => agregarAlCarrito(producto.id);
    } else {
        // Redirigir si el producto no existe
        window.location.href = 'index.html';
    }
}

// Función para finalizar compra
function finalizarCompra() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío. Agrega algunos productos antes de finalizar la compra.');
        return;
    }
    
    // Simular proceso de checkout
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    if (confirm(`¿Finalizar compra por $${total.toLocaleString()} CLP?`)) {
        alert('¡Gracias por tu compra! Serás redirigido al proceso de pago.\n\nRecibirás tus artes digitales por email inmediatamente después del pago.');
        
        // Limpiar carrito
        carrito = [];
        localStorage.removeItem('carrito');
        actualizarContadorCarrito();
        
        if (window.location.pathname.includes('carrito.html')) {
            mostrarItemsCarrito();
        }
        
        // Redirigir a página de confirmación (en un caso real)
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
}

// INICIALIZACIÓN CUANDO EL DOCUMENTO ESTÁ LISTO
document.addEventListener('DOMContentLoaded', function() {
    // Cargar detalles del producto si estamos en esa página
    cargarDetallesProducto();
    
    // Mostrar items del carrito si estamos en esa página
    if (window.location.pathname.includes('carrito.html')) {
        mostrarItemsCarrito();
        
        // Configurar botón de finalizar compra
        document.getElementById('finalizar-compra').addEventListener('click', finalizarCompra);
    }
    
    // Actualizar contador del carrito en todas las páginas
    actualizarContadorCarrito();
    
    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});