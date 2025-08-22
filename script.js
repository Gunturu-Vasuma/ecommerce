const products = [
    { id: 1, name: "T-Shirt", price: 19.99 },
    { id: 2, name: "Jeans", price: 39.99 },
    { id: 3, name: "Sneakers", price: 59.99 },
    { id: 4, name: "Cap", price: 14.99 }
  ];
  
  let cart = [];
  
  const productList = document.getElementById("product-list");
  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cart-items");
  const totalPrice = document.getElementById("total");
  
  // Render products
  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>$${product.price.toFixed(2)}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
  
  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCart();
  }
  
  function updateCart() {
    cartCount.textContent = cart.length;
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
      total += item.price;
      const li = document.createElement("li");
      li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
      cartItems.appendChild(li);
    });
    totalPrice.textContent = total.toFixed(2);
  }
  