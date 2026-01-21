import { cart, removeFromCart, addQuantity, saveToStorage } from '../data/cart.js';
import { products } from '../data/products.js';
import { formatCurrency } from './utils/money.js';
import { updateCartCount } from './utils/updatequantity.js';
import deliveryoptions from '../data/deliverydate.js'
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';

function orderRenderSummary() {
  

  let cartSummary = '';
  cart.forEach((cartItem) => {
    let productId = cartItem.productId;

    let matchingProduct;
    products.forEach((product) => {
      if (product.id === productId) {
        matchingProduct = product;
      }
    });
    let selecteddeliveryoption;
    deliveryoptions.forEach((option) => {
      if (option.id === cartItem.deliveryoptionsId) {
        selecteddeliveryoption = option;
      }
    })
    if (!selecteddeliveryoption) {
      selecteddeliveryoption = deliveryoptions[0];
    }
    const today = dayjs();
    const deliveryDate = today.add(
      selecteddeliveryoption.deliveryDays, 'days'
    );
    const dateString = deliveryDate.format('dddd , MMMM D')
    cartSummary += `
  <div class="cart-item js-cart-item-${matchingProduct.id}">
    <div class="delivery-date">Delivery date:
    <span class="js-delivery-date-${matchingProduct.id}" >${dateString}</span> </div>
    <div class="order-details">
      <div><img class="image-product" src="${matchingProduct.image}" alt=""></div>
      <div>
        <div class="product-name"> ${matchingProduct.name}</div>
        <div class="product-cost-indetails">$${formatCurrency(matchingProduct.priceCents)}</div>
        <div>
          <span>Quantity:
            <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
          </span>
          <span class="update-quantity-link link-primary js-update-quantity"
                       data-product-id=${matchingProduct.id}> Update 
          </span>
          <input type="number" class="product-quantity-input js-product-quantity-input js-new-quantity-${matchingProduct.id}" value="${cartItem.quantity}" min="1" max="1000" >
          <span class="save-quantity-link link-primary js-save-quantity"
                       data-product-id=${matchingProduct.id} >
          save
          </span>

                       
          <span class="delete-quantity-link link-primary js-remove-from-cart"
                  data-remove-from-cart=${matchingProduct.id}  > Delete 
          </span>
        </div>
      </div>
      <div>
        <div class="product-name js-delivery-options">Choose a delivery option:</div>
        ${deliveryOptionsHTML(matchingProduct.id, cartItem)}
       
      </div>

    </div>
  </div>
  `;
  });
  console.log(cartSummary);
  document.querySelector('.js-products').innerHTML = cartSummary;

  function deliveryOptionsHTML(productId, cartItem) {
    let html = '';
    deliveryoptions.forEach((deliveryOption) => {
      const today = dayjs();
      const deliveryDate = today.add(
        deliveryOption.deliveryDays, 'days'
      );
      const ischecked = deliveryOption.id === cartItem.deliveryoptionsId;
      const dateString = deliveryDate.format('dddd , MMMM D')
      let priceString = '';
      if (deliveryOption.deliveryCost === '0') {
        priceString = 'FREE'
      }
      else {
        priceString = `$${formatCurrency(deliveryOption.deliveryCost)} -`
      }

      html += `
    <div class="deliverydates">
          <input type="radio" name="delivery-${productId}" class="delivery-option"
              ${ischecked ? "checked" : ""}
              data-product-id="${productId}"
              data-delivery-date="${dateString}"
              data-delivery-option-id="${deliveryOption.id}">
            <div>
              <div class="delivery-option-date">${dateString}</div>
              <div class="delivery-option-price">${priceString} Shipping</div>
            </div>
        </div>
    `
    })
    return html;

  };

  document.querySelectorAll('.delivery-option').forEach((deliveryoption) => {
    deliveryoption.addEventListener('click', () => {
      const productId = deliveryoption.dataset.productId;
      const productOptionId = deliveryoption.dataset.deliveryOptionId;
      const deliveryDate = deliveryoption.dataset.deliveryDate;
      cart.forEach((item) => {
        if (item.productId === productId) {
          item.deliveryoptionsId = productOptionId;
          updateCartCount();
          saveToStorage();
        }
      })
      document.querySelector(`.js-delivery-date-${productId}`).innerHTML = deliveryDate
    })
  });




  document.querySelectorAll('.js-remove-from-cart').forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.removeFromCart;
      removeFromCart(productId);
      document.querySelector(`.js-cart-item-${productId}`).remove();

    })

  })


  document.querySelectorAll('.js-update-quantity').forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      // Code to update quantity goes here
      console.log(productId);
      document.querySelector(`.js-cart-item-${productId}`).classList.add('is-editing')

    })
  });
  document.querySelectorAll('.js-save-quantity').forEach((link => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;

      document.querySelector(`.js-cart-item-${productId}`).classList.remove('is-editing');
      const newQuantity = document.querySelector(`.js-new-quantity-${productId}`).value;
      console.log(newQuantity);
      addQuantity(productId, parseInt(newQuantity));
      document.querySelector(`.js-quantity-label-${productId}`).innerHTML = newQuantity;
    })
  }))
updateCartCount()
}
orderRenderSummary()
