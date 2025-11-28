// ===== FUNCIONES DEL CARRITO =====
function getCart() {
  return JSON.parse(localStorage.getItem('trashart-cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('trashart-cart', JSON.stringify(cart));
}

function addToCart(name, price) {
  let cart = getCart();
  const item = cart.find(i => i.name === name);
  if (item) {
    item.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  saveCart(cart);
  updateCartCount();
  alert(`"${name}" añadido al carrito`);
}

function updateCartCount() {
  const count = getCart().reduce((sum, i) => sum + i.quantity, 0);
  const countEl = document.getElementById('cart-count');
  if (countEl) countEl.textContent = count;
}

function clearCart() {
  localStorage.removeItem('trashart-cart');
  updateCartCount();
  const summary = document.getElementById('cart-summary');
  if (summary) summary.textContent = 'Tu carrito está vacío';
  const menu = document.getElementById('cart-menu');
  if (menu) menu.style.display = 'none';
}

// ===== CARRITO FLOTANTE ARRASTRABLE (mejorado) =====
function initDraggableCart() {
  const cart = document.getElementById('cart-icon');
  if (!cart) return;

  let isDragging = false;
  let pos3 = 0, pos4 = 0;

  // Cargar posición guardada
  const savedPos = JSON.parse(localStorage.getItem('cart-position'));
  if (savedPos) {
    cart.style.left = savedPos.x + 'px';
    cart.style.top = savedPos.y + 'px';
    cart.style.right = 'auto';
    cart.style.bottom = 'auto';
  } else {
    // Posición inicial: esquina inferior derecha
    cart.style.right = '20px';
    cart.style.bottom = '20px';
    cart.style.left = 'auto';
    cart.style.top = 'auto';
  }

  function dragMouseDown(e) {
    e.preventDefault();
    isDragging = false;
    pos3 = e.clientX || e.touches[0].clientX;
    pos4 = e.clientY || e.touches[0].clientY;

    // Escuchadores de movimiento
    const moveHandler = (e) => {
      isDragging = true;
      const clientX = e.clientX || e.touches[0].clientX;
      const clientY = e.clientY || e.touches[0].clientY;
      elementDrag(clientX, clientY);
    };

    const upHandler = () => {
      document.removeEventListener('mousemove', moveHandler);
      document.removeEventListener('mouseup', upHandler);
      document.removeEventListener('touchmove', moveHandler);
      document.removeEventListener('touchend', upHandler);
      
      if (isDragging) {
        const rect = cart.getBoundingClientRect();
        localStorage.setItem('cart-position', JSON.stringify({
          x: rect.left,
          y: rect.top
        }));
      }
    };

    document.addEventListener('mousemove', moveHandler);
    document.addEventListener('mouseup', upHandler);
    document.addEventListener('touchmove', moveHandler, { passive: false });
    document.addEventListener('touchend', upHandler);
  }

  function elementDrag(clientX, clientY) {
    const dx = pos3 - clientX;
    const dy = pos4 - clientY;
    pos3 = clientX;
    pos4 = clientY;

    const newLeft = cart.offsetLeft - dx;
    const newTop = cart.offsetTop - dy;

    const maxX = window.innerWidth - cart.offsetWidth;
    const maxY = window.innerHeight - cart.offsetHeight;

    cart.style.left = Math.max(0, Math.min(newLeft, maxX)) + 'px';
    cart.style.top = Math.max(0, Math.min(newTop, maxY)) + 'px';
    cart.style.right = 'auto';
    cart.style.bottom = 'auto';
  }

  // Eventos para mouse y touch
  cart.addEventListener('mousedown', dragMouseDown);
  cart.addEventListener('touchstart', dragMouseDown, { passive: false });
}

// ===== MANEJADOR DE CLIC EN EL CARRITO =====
function initCartClickHandler() {
  const cartIcon = document.getElementById('cart-icon');
  const cartMenu = document.getElementById('cart-menu');

  if (!cartIcon || !cartMenu) return;

  cartIcon.addEventListener('click', (e) => {
    // Evitar que el clic active el arrastre
    if (e.type === 'click') {
      e.stopPropagation();
      e.preventDefault();
      
      if (cartMenu.style.display === 'block') {
        cartMenu.style.display = 'none';
        return;
      }

      // Actualizar resumen
      const cart = getCart();
      const summary = document.getElementById('cart-summary');
      if (summary) {
        if (cart.length === 0) {
          summary.textContent = 'Tu carrito está vacío';
        } else {
          const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
          const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
          summary.textContent = `${totalItems} artículo(s) — €${total.toFixed(2)}`;
        }
      }

      // Posicionar menú
      const rect = cartIcon.getBoundingClientRect();
      cartMenu.style.left = rect.left + 'px';
      cartMenu.style.top = rect.bottom + 5 + 'px';
      cartMenu.style.display = 'block';
    }
  });

  // Cerrar al hacer clic fuera
  document.addEventListener('click', (e) => {
    if (!cartIcon.contains(e.target) && !cartMenu.contains(e.target)) {
      cartMenu.style.display = 'none';
    }
  });
}

// ===== INICIALIZAR AL CARGAR LA PÁGINA =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initDraggableCart();
  initCartClickHandler();
});