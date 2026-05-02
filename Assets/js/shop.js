const btn = document.getElementById('mobile-menu-button');
  const menu = document.getElementById('mobile-menu');

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });
  const productContainer = document.getElementById('productContainer');
let allProducts = [];
let products = fetch('./Assets/js/products.json')
    .then(response => response.json())
    .then(data => {
        allProducts = data;
        displayProducts(allProducts);})
    .catch(error => console.error('Error fetching data:', error));


 function createProductCard(product) {
    let products = document.createElement('div');
    products.classList.add('hover:border-2', 'hover:border-pink-600', 'hover:-translate-y-5' ,'rounded-lg', 'p-3', 'shadow-lg/30');
    products.innerHTML = `
         <img src="${product.img}" alt="${product.name}" class="w-full h-80">
        <p class="text-2xl">${product.name}</p>
        <p class="text-xl"><i class="bi bi-star-fill text-yellow-200"></i>4.8(214 Reviews)</p>
        <p class="text-xl">Price: &#8377; ${product.price}</p>
        <div class="flex flex-row justify-between">
        <a href="cart.html">
        <button class="bg-pink-600 text-white hover:bg-pink-700 text-2xl rounded-full py-2 px-3 addBtn">Add to cart</button>
        </a>
        <p class="text-pink-600 border-1 border-black rounded-full p-2 text-xl"><i class="bi bi-heart-fill"></i></p>
        </div>
    `;
    productContainer.appendChild(products);
}
function displayProducts(products) {
    productContainer.innerHTML = '';
    products.forEach(product => createProductCard(product));
}
 
 function filterProducts(category) {
    if (category === 'all') {
        displayProducts(allProducts);
    } else {
        let filtered = allProducts.filter(p => p.category === category);
        displayProducts(filtered);
    }
 
    if(category === 'lowToHigh') {
        let filteredProducts = allProducts.sort((a, b) => a.price - b.price);
        displayProducts(filteredProducts);
    } else if(category === 'highToLow') {
        let filteredProducts = allProducts.sort((a, b) => b.price - a.price);
        displayProducts(filteredProducts);
    }
 
 
}
let cart = JSON.parse(localStorage.getItem('cart')) || [];
productContainer.addEventListener('click', (e) => {
  products.forEach(product=>{
  // Check if the clicked element is an "Add to Cart" button
  if (e.target.classList.contains('addBtn')&& product.id === e.target) {
  addToCart(e.target);  
    console.log(product)
  }
})
});
function addToCart(product) {
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart)); // Save to storage

}