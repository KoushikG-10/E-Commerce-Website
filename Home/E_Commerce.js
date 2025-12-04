let allProducts = [];

function fetchData() {
  fetch('https://dummyjson.com/products')
    .then((res) => {
      // console.log(res);
      return res.json();
    })
    .then((value) => {
      allProducts = value.products;
      displayProduct(allProducts);
      localStorage.setItem('allproducts', JSON.stringify(allProducts));
    });
}

fetchData();

function displayProduct(products) {
  // console.log('from displayProduct', products);

  let output = '';

  products.map((v) => {
    let rating = Math.round(v.rating);

    output += `
    <div class="card-container">
      <img src="${v.thumbnail}"  alt="${v.title}" /> 
      <h2 class="title">${v.title}</h2>
      <p class="rating">${'⭐'.repeat(rating)}</p>
      <div class="actions">
       <p class="price">Price: &#8377; ${v.price} </p>
       <button class="btn" onclick = "viewMore(${v.id})"> View Details </button>
      </div>
    </div>
    `;
  });
  document.getElementById('containerBox').innerHTML = output;
}

document
  .getElementById('searchproduct')
  .addEventListener('input', function searchTerm(e) {
    // console.log(e);
    let searchItem = e.target.value.toLowerCase();
    // console.log(searchItem);
    let filterProducts = allProducts.filter((product) => {
      return (
        product.title.toLowerCase().includes(searchItem) ||
        product.category.toLowerCase().includes(searchItem)
      );
    });
    console.log(filterProducts);
    displayProduct(filterProducts);
  });

function viewMore(id) {
  // console.log(id);
  localStorage.setItem('productId', id);
  window.location.href = '../View More/view_more.html';
}
