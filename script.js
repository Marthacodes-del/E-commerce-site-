document.addEventListener("DOMContentLoaded", () => {
  const cartEl = document.getElementById("cart");
  const cartBtn = document.getElementById("cartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartCount = document.getElementById("cartCount");
  const clearCartBtn = document.getElementById("clearCart");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const continueBtn = document.getElementById("continueBtn");
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");

  // Modals
  const modal = document.getElementById("modal");
  const closeModal = document.getElementById("closeModal");
  const modalImg = document.getElementById("modalImg");
  const modalName = document.getElementById("modalName");
  const modalPrice = document.getElementById("modalPrice");
  const modalDesc = document.getElementById("modalDesc");
  const modalAddToCart = document.getElementById("modalAddToCart");

  const checkoutModal = document.getElementById("checkoutModal");
  const checkoutTotal = document.getElementById("checkoutTotal");
  const confirmCheckout = document.getElementById("confirmCheckout");
  const cancelCheckout = document.getElementById("cancelCheckout");
  const customerName = document.getElementById("customerName");
  const customerEmail = document.getElementById("customerEmail");
  const paymentMethod = document.getElementById("paymentMethod");

  // Products
  const products = [
    { id: 1, name: "Laptop", price: 65000, category: "electronics", img: "image1.png", desc: "A fast, reliable laptop." },
    { id: 2, name: "Headphones", price: 4000, category: "electronics", img: "image2.png", desc: "High-quality sound headphones." },
    { id: 3, name: "Shoes", price: 2500, category: "fashion", img: "image3.png", desc: "Comfortable everyday shoes." },
    { id: 4, name: "Backpack", price: 3200, category: "accessories", img: "image4.png", desc: "Durable stylish backpack." },
    { id: 5, name: "Smartphone", price: 30000, category: "electronics", img: "image6.png", desc: "Latest model smartphone." },
    { id: 6, name: "Jacket", price: 5000, category: "fashion", img: "image5.png", desc: "Warm stylish jacket." }
  ];

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch {}
  }

  // Render Products
  function renderProducts() {
    const productList = document.getElementById("productList");
    productList.innerHTML = "";
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = products.filter(p =>
      (selectedCategory === "all" || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(searchText)
    );

    if (filtered.length === 0) {
      productList.innerHTML = "<p>No products found</p>";
      return;
    }

    filtered.forEach(p => {
      const div = document.createElement("div");
      div.classList.add("product");
      div.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price} KES</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
        <button onclick="viewDetails(${p.id})">View Details</button>
      `;
      productList.appendChild(div);
    });
  }

  // Add to Cart
  window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty++;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    saveCart();
    renderCart();
  };

  // View Details
  window.viewDetails = function(id) {
  const product = products.find(p => p.id === id);
  modalImg.src = product.img;  
  modalName.textContent = product.name;
  modalPrice.textContent = product.price + " KES";
  modalDesc.textContent = product.desc;
  modal.style.display = "flex";

  modalAddToCart.onclick = () => {
    addToCart(product.id);
    modal.style.display = "none";
  };
};


  closeModal.addEventListener("click", () => modal.style.display = "none");
  window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
    if (e.target === checkoutModal) checkoutModal.style.display = "none";
  };

  // Render Cart
  function renderCart() {
    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {
      total += item.price * item.qty;
      count += item.qty;

      const div = document.createElement("div");
      div.innerHTML = `
        <p>${item.name} x ${item.qty} — ${item.price * item.qty} KES</p>
        <button onclick="changeQty(${item.id}, 1)">+</button>
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      `;
      cartItems.appendChild(div);
    });

    cartTotal.textContent = total;
    cartCount.textContent = count;
  }

  // Change Qty
  window.changeQty = function(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty += change;
      if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    renderCart();
  };

  // Remove
  window.removeFromCart = function(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
  };

  // Clear Cart
  clearCartBtn.addEventListener("click", () => {
    cart = [];
    saveCart();
    renderCart();
  });

  // Checkout
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty 🛒");
      return;
    }
    checkoutTotal.textContent = cartTotal.textContent;
    checkoutModal.style.display = "flex";
  });

  confirmCheckout.addEventListener("click", () => {
    if (!customerName.value || !customerEmail.value || !paymentMethod.value) {
      alert("Please fill all checkout fields.");
      return;
    }
    alert(`✅ Thank you ${customerName.value}! 
Your order of ${cartTotal.textContent} KES will be processed via ${paymentMethod.value.toUpperCase()}.`);
    cart = [];
    saveCart();
    renderCart();
    checkoutModal.style.display = "none";
    cartEl.classList.remove("open");
  });

  cancelCheckout.addEventListener("click", () => {
    checkoutModal.style.display = "none";
    cartEl.classList.remove("open");
  });

  // Toggle Cart
  cartBtn.addEventListener("click", () => cartEl.classList.add("open"));
  closeCartBtn.addEventListener("click", () => cartEl.classList.remove("open"));
  continueBtn.addEventListener("click", () => cartEl.classList.remove("open"));

  // Search + Filter 
  searchInput.addEventListener("input", renderProducts);
  categoryFilter.addEventListener("change", renderProducts);

  // Init
  renderProducts();
  renderCart();
});
