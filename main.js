document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('nav.top-nav a');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
  }
});
// Base de datos de productos (puedes expandirla fácilmente)
const productDetails = {
  "Vestido Eclipse": {
    description: "Vestido midi inspirado en eclipses lunares. Con encaje negro italiano, cadenas desmontables de acero quirúrgico y forro de seda vegana.",
    material: "Encaje 100% reciclado, forro de seda de eucalipto.",
    fit: "Ajuste ceñido. Tallas disponibles: S, M, L.",
    care: "Lavar a mano en frío. No usar blanqueador.",
    inspiration: "Diseñado durante la luna negra de octubre 2023."
  },
  "Camiseta Baphomet": {
    description: "Camiseta oversize con estampado serigrafiado a mano del símbolo de Baphomet invertido.",
    material: "Algodón orgánico 180g/m², certificado GOTS.",
    fit: "Corte holgado. Tallas: XS a XL.",
    care: "Lavar del revés a 30°C. No secar en secadora.",
    inspiration: "Homenaje a las raíces ocultas del punk industrial."
  }
};

function showProductDetail(productName) {
  const detail = productDetails[productName];
  const dialog = document.getElementById('productDetailDialog');
  const title = document.getElementById('detail-title');
  const content = document.getElementById('detail-content');

  if (!detail) {
    content.innerHTML = '<p>Detalles no disponibles.</p>';
    title.textContent = productName;
  } else {
    title.textContent = productName;
    content.innerHTML = `
      <p><strong>Descripción:</strong> ${detail.description}</p>
      <p><strong>Material:</strong> ${detail.material}</p>
      <p><strong>Ajuste:</strong> ${detail.fit}</p>
      <p><strong>Cuidados:</strong> ${detail.care}</p>
      <p><em>Inspiración:</em> ${detail.inspiration}</p>
    `;
  }

  dialog.showModal();
}

function closeProductDetail() {
  document.getElementById('productDetailDialog').close();
}

// Cerrar con la tecla Escape (ya lo tienes en main.js, pero por si acaso)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const dialog = document.getElementById('productDetailDialog');
    if (dialog && dialog.open) dialog.close();
  }
});