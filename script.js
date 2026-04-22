// ---------------- PRODUCTS ----------------
const products = [
    { id: 1, name: "Phone", price: 15000, category: "electronics", img: "https://images.hindustantimes.com/tech/img/2025/01/02/1600x900/iphone_16_pro_price_india_1725908169871_1735786663922.jpg" },
    { id: 2, name: "Laptop", price: 55000, category: "electronics", img: "https://mrlaptop.pk/wp-content/uploads/2018/09/Apple-Macbook-Pro-MPXV2-Price-in-Pakistan-600x600.jpg.webp" },
    { id: 3, name: "T-Shirt", price: 500, category: "fashion", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0dhbHvgu3kDtl5Sg2oPSlZ1GJZ3N7av73Mw&s" },
    { id: 4, name: "Jeans", price: 1200, category: "fashion", img: "https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/31661011/2024/12/7/ec3706cc-53a6-4579-8d03-847be08905321733545069444-DENIMLOOK-Men-Relaxed-Fit-Mid-Rise-Baggy-Stretchable-Jeans-5-1.jpg" },
    { id: 5, name: "Book - JS Guide", price: 300, category: "books", img: "https://miro.medium.com/v2/resize:fit:1200/1*S81O15rjKfG-BFdnNC6-GQ.jpeg" },
    { id: 6, name: "TV", price: 30000, category: "TV", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8IevOTzOILmLfUr_HFPsjRG_81UfnabZkCw&s" },
    { id: 7, name: "Fridge", price: 80000, category: "Fridge", img: "https://img-prd-pim.poorvika.com/product/samsung-183-l-direct-cool-single-door-5-star-refrigerator-rr20d2725rz-nl-mignight-blossom-red-front-view.png" },
    { id: 8, name: "Washing machine", price: 30000, category: "Washing machine", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpCZYHSxepm7xvgFwx1SMl7wiLEUEGUDwCQA&s" },
    { id: 9, name: "Watch", price: 30000, category: "Watch", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIfVko1xRz1gkKSTqc_nQFJQcYAHNBP0KE1A&s" },
    { id: 10, name: "Helmet", price: 30000, category: "Helmet", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIxECscRsaE4nlf3QniQtY_q6u4FbxzDDEJA&s" },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ---------------- DISPLAY PRODUCTS ----------------
function displayProducts(data) {
    const container = document.getElementById("productContainer");
    container.innerHTML = "";

    data.forEach(p => {
        container.innerHTML += `
            <div class="product">
                <img src="${p.img}">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });
}

displayProducts(products);

// ---------------- ADD TO CART ----------------
function addToCart(id) {
    let item = cart.find(p => p.id === id);

    if (item) {
        item.qty += 1;
    } else {
        let product = products.find(p => p.id === id);
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
}

// ---------------- SAVE CART ----------------
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// ---------------- CART COUNT ----------------
function updateCartCount() {
    let count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cartCount").innerText = count;
}

updateCartCount();

// ---------------- OPEN CART ----------------
function openCart() {
    document.getElementById("cartModal").style.display = "block";
    renderCart();
}

function closeCart() {
    document.getElementById("cartModal").style.display = "none";
}

// ---------------- RENDER CART ----------------
function renderCart() {
    let container = document.getElementById("cartItems");
    container.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        container.innerHTML += `
            <div class="cart-item">
                <span>${item.name} (x${item.qty})</span>
                <span>₹${item.price * item.qty}</span>
                <button onclick="removeItem(${item.id})">X</button>
            </div>
        `;
    });

    document.getElementById("totalPrice").innerText = "Total: ₹" + total;
}

// ---------------- REMOVE ITEM ----------------
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCart();
}

// ---------------- SEARCH ----------------
document.getElementById("search").addEventListener("input", function () {
    let value = this.value.toLowerCase();

    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

// ---------------- FILTER CATEGORY ----------------
document.getElementById("categoryFilter").addEventListener("change", function () {
    let value = this.value;

    if (value === "all") {
        displayProducts(products);
    } else {
        let filtered = products.filter(p => p.category === value);
        displayProducts(filtered);
    }
});