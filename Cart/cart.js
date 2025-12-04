document.addEventListener('DOMContentLoaded', () => {
  displayCart();
});

function displayCart() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let cartContent = document.getElementById('cartContent');
  let totalPrice = document.getElementById('totalPrice');
  console.log(cart);

  cartContent.innerHTML = '';
  let totalBill = 0;

  if (cart.length == 0) {
    cartContent.innerHTML = '<p> Your Cart is empty start shopping...</p>';
  }

  cart.map((product, i) => {
    totalBill += product.price * 80;
    let productElement = document.createElement('div');
    productElement.setAttribute('class', 'product-info');
    productElement.innerHTML = `
    <div class="img-div"> 
     <img src="${product.thumbnail}"/>
    </div>
    <div class="prod-content">
     <h2> ${product.title}</h2>
     <p>Availability: ${product.availabilityStatus}</p>
     <p>Category: ${product.category}</p>
     <p>Return Policy: ${product.returnPolicy}</p>
     <p>Shipping Information: ${product.shippingInformation}</p>
     <p>Stock: ${product.stock}</p>
     <p>Warranty Information: ${product.warrantyInformation}</p>
     <p>Price: &#8377; ${Math.round(product.price * 80)}</p>
    </div>
     <div class="remove-btn">
     <button class="btn" onclick="removeCart(${i})">Remove</button>
    </div>
    `;
    cartContent.appendChild(productElement);
  });
  totalPrice.innerHTML = `<h1> Total Price: &#8377;${totalBill}</h1>`;
}

function removeCart(i) {
  console.log(i);
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.splice(i, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  displayCart();
}

// document.querySelectorAll('.remove-btn').forEach((button) => {
//   button.addEventListener('click', (e) => {
//     console.log(e);
//     let id = e.target.dataset.id;
//     let cart = JSON.parse(localStorage.getItem('cart')) || [];
//     let newCart = cart.filter((x) => {
//       x.id != id;
//     });
//     console.log(newCart);

//     localStorage.setItem('cart', JSON.stringify(newcart));
//     displayCart();
//   });
// });
