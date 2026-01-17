import { cart } from '../../data/cart.js';
export function updateCartCount() {
  let totalquantity = 0;
  cart.forEach((item) => {
    totalquantity += item.quantity;
  });
  document.querySelector('.js-cart-quantity').innerHTML = totalquantity;
}