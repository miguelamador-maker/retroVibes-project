// /public/js/cart.js
document.addEventListener('DOMContentLoaded', () => {
  const cartItems = document.getElementById('cart-items');
  if (!cartItems) return;

  // Leemos datos desde atributos data-* que pusimos en el EJS
  const updateCart = async (id, quantity) => {
    const response = await fetch(`/cart/update/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity })
    });
    const data = await response.json();
    if (data.success) {
      document.querySelector(`[data-id="${id}"] .subtotal`).textContent =
        `$${data.subtotal.toLocaleString('es-CL')}`;
      document.getElementById('total').textContent =
        `$${data.total.toLocaleString('es-CL')}`;
      document.getElementById('cart-count').textContent = data.cartCount;
    }
  };

  // Botones +1 / -1
  cartItems.addEventListener('click', e => {
    const btn = e.target.closest('.btn-decrease, .btn-increase');
    if (!btn) return;

    const cartItem = btn.closest('.cart-item');
    const id   = cartItem.dataset.id;
    const stock = parseInt(cartItem.dataset.stock);
    const input = cartItem.querySelector('.qty-input');
    let qty = parseInt(input.value);

    if (btn.classList.contains('btn-decrease')) qty = Math.max(1, qty - 1);
    else                                       qty = Math.min(stock, qty + 1);

    input.value = qty;
    updateCart(id, qty);
  });

  // Eliminar
  cartItems.addEventListener('click', e => {
    const btn = e.target.closest('.btn-remove');
    if (!btn || !confirm('¿Eliminar producto?')) return;

    const cartItem = btn.closest('.cart-item');
    const id = cartItem.dataset.id;

    fetch(`/cart/remove/${id}`, { method: 'DELETE' })
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          cartItem.remove();
          document.getElementById('total').textContent = `$${data.total.toLocaleString('es-CL')}`;
          document.getElementById('cart-count').textContent = data.cartCount;
          if (data.cartCount === 0) location.reload();
        }
      });
  });
});