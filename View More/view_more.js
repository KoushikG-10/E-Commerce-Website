let allproducts = JSON.parse(localStorage.getItem('allproducts'));
let productID = localStorage.getItem('productId');
let product_details = document.getElementById('container-box');
let review_details = document.getElementById('reviews');

document.addEventListener('DOMContentLoaded', () => {
  if (allproducts && productID) {
    let selectedProduct = allproducts.find((x) => x.id == productID);
    // console.log(selectedProduct);
    if (selectedProduct) {
      product_details.innerHTML = `
      <div id="card-content">
        <div id="img-tag">
         <img src="${selectedProduct.thumbnail}"/>
        </div>
        <div id="product-details">
         <h2 class="m-bottom">${selectedProduct.title}</h2>
         <p class="m-bottom">Brand:${selectedProduct.brand}</p>
         <p class="m-bottom">Category:${selectedProduct.category}</p>
         <p class="m-bottom">Description:${selectedProduct.description}</p>
         <p class="m-bottom">Price:&#8377;${selectedProduct.price}</p>
         <div id="btn-actions">
         <button class="btn cart_btn" id="addToCart">Add to Cart</button>
         <button class="btn back_btn" id="backBtn">Back to Home</button>
         </div>
        </div>
      </div>
    `;
      let output = '';

      selectedProduct.reviews.map((v) => {
        let rating = v.rating;
        let max_rating = 5;

        output += `
       <div class="review-content">
       <p class="heart"><span>${'❤️'.repeat(
         v.rating
       )}</sapn><span>${'🖤'.repeat(max_rating - rating)}</span></p>
        <p>${v.comment}</p>
        <p class="m-bottom">By ${v.reviewerName} on ${new Date(
          v.date
        ).toDateString()} ${new Date(v.date).toTimeString()}</p>
        <hr/>
        </div>
      `;
      });

      document.getElementById('backBtn').addEventListener('click', () => {
        window.location.href = '../Home/E_Commerce.html';
      });

      document.getElementById('addToCart').addEventListener('click', () => {
        AddToCart(selectedProduct);
      });

      review_details.innerHTML = output;
    } else {
      product_details.innerHTML = '<p> Product Not Found</p>';
    }
  } else {
    product_details.innerHTML = '<p> Product Not Found</p>';
  }
});

function AddToCart(prod) {
  console.log(prod);

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(prod);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Product added to the cart');
}
