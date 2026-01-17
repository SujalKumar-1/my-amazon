export let cart =
  JSON.parse(localStorage.getItem('cart'));
if (!cart) {
  cart =  [
    {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
    
      quantity: 2,

      deliveryoptionsId:'1',
    },
    {
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
     
      quantity: 1,

      deliveryoptionsId: '2'
    },
  ]
};
;
export function saveToStorage() {
  localStorage.setItem('cart',JSON.stringify(cart));
}
export function updateCartCount() {
  let totalquantity = 0;
  cart.forEach((item) => {
    totalquantity += item.quantity;
  });
  document.querySelector('.js-cart-quantity').innerHTML = totalquantity;
}

export function addToCart(productId, productQuantity) {
  let matchingProduct;
  cart.forEach((item) => {
    if (item.productId === productId) {
      matchingProduct = item;
    }
  });
  if (matchingProduct) {
    matchingProduct.quantity += parseInt(productQuantity);
  } else {
    cart.push({
      productId: productId,
      quantity: parseInt(productQuantity),
      deliveryoptionsId: '1'

    })
    updateCartCount();
  }
  saveToStorage();
}
export function removeFromCart(productId) {
  let newCart = [];
  cart.forEach((item) => { 
    if (item.productId !== productId) { 
       newCart.push(item);
    }
    cart = newCart;
    saveToStorage();
    updateCartCount();
  });
  
}
export function addQuantity(productId, newQuantity) {
  cart.forEach((item) => {
    if (item.productId === productId) {
      item.quantity = newQuantity;
      console.log(cart);
      saveToStorage();
      updateCartCount();
    }
  })
  
}