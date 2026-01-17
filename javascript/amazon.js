import { products } from '../data/products.js';
import { cart, addToCart } from '../data/cart.js';
import { formatCurrency } from './utils/money.js';
import { updateCartCount } from './utils/updatequantity.js';
let productsHTML = '';

products.forEach((product) => {

  productsHTML += `
          <div class="productcontainer">
              <div class="productimagecontainer">
              <img class="productimages" src="${product.image}" alt="">
            </div>
            <div class="text-2line-nooverflow productname">
              ${product.name}
            </div>
            <div class="productratingcontainer">
                <img class="ratingimage" src="images/ratings/rating-${product.rating.stars * 10}.png" alt="">
                <div class="totalrating">${product.rating.count}</div>
            </div>
            <div class="productcost">
              $${formatCurrency(product.priceCents)}
            </div>
            <select class="quantity js-quantity-${product.id}">
              <option selected="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>  
              <option value="4">4</option>  
              <option value="5">5</option>  
              <option value="6">6</option>  
              <option value="7">7</option>  
              <option value="8">8</option>  
              <option value="9">9</option>  
              <option value="10">10</option>  
            </select>
            <div class="addedtocart
            js-added-to-cart-${product.id}">
              <img class="check" src="images/icons/checkmark.png" alt="">
              Added
            </div>

            <button class="addtocart js-add-to-cart" 
            data-product-id=${product.id}>Add to Cart</button>

        </div>
      `;
});
const productsGrid = document.querySelector('.js-products-grid');

if (productsGrid) {
  // Ye code sirf tabhi chalega jab products-grid page par hogi
  productsGrid.innerHTML = productsHTML;
}


let timeoutId = {};




document.querySelectorAll('.js-add-to-cart').forEach((button) => {
  button.addEventListener('click', () => {
    const productId = button.dataset.productId;
    const productQuantity = document.querySelector(`.js-quantity-${productId}`).value;

    addToCart(productId, productQuantity);
    updateCartCount();


    document.querySelector(`.js-added-to-cart-${productId}`).classList.add('addedtocart-done');

    clearTimeout(timeoutId[productId]);

    timeoutId[productId] = setTimeout(() => {
      document.querySelector(`.js-added-to-cart-${productId}`).classList.remove('addedtocart-done');
    }, 2000);


  });

});
updateCartCount();
