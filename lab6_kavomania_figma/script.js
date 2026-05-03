const pages = document.querySelectorAll(".screen");
const links = document.querySelectorAll("[data-page]");
const productsBox = document.getElementById("products");
const cartText = document.getElementById("cartText");
const cartItems = document.getElementById("cartItems");
const searchInput = document.getElementById("searchInput");

const products = [
    { id: 1, name: "Арабіка Ефіопія", price: 860 },
    { id: 2, name: "Капучинатор ручний", price: 649 },
    { id: 3, name: "Кавомолка електрична", price: 780 }
];

let cart = [];

function showPage(pageId) {
    pages.forEach(page => page.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");
}

links.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        showPage(this.dataset.page);
    });
});

document.getElementById("orderBtn").addEventListener("click", function() {
    alert("Перехід до каталогу товарів");
    showPage("catalog");
});

function renderProducts(list = products) {
    productsBox.innerHTML = "";

    if (list.length === 0) {
        productsBox.innerHTML = "<p>Товар не знайдено</p>";
        return;
    }

    list.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-img"></div>
            <h3>${product.name}</h3>
            <p>${product.price} грн</p>
            <button onclick="addToCart(${product.id})">До кошика</button>
        `;

        productsBox.appendChild(card);
    });
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    cart.push(product);
    alert("Товар додано до кошика");
    renderCart();
}

function renderCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartText.textContent = "Ваш кошик поки порожній";
        return;
    }

    cartText.textContent = "Товари у кошику:";

    cart.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            ${item.name} — ${item.price} грн
            <button onclick="removeFromCart(${index})">×</button>
        `;
        cartItems.appendChild(row);
    });
}

function removeFromCart(index) {
    if (confirm("Видалити товар з кошика?")) {
        cart.splice(index, 1);
        renderCart();
    }
}

document.getElementById("searchBtn").addEventListener("click", function() {
    const value = searchInput.value.toLowerCase();
    const filtered = products.filter(product => product.name.toLowerCase().includes(value));
    renderProducts(filtered);
});

searchInput.addEventListener("input", function() {
    const value = searchInput.value.toLowerCase();
    const filtered = products.filter(product => product.name.toLowerCase().includes(value));
    renderProducts(filtered);
});

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const login = document.getElementById("login").value;
    const password = document.getElementById("password").value;

    if (login === "" || password === "") {
        alert("Заповніть логін і пароль");
        return;
    }

    alert("Вхід виконано успішно");
});

document.getElementById("registerBtn").addEventListener("click", function() {
    alert("Форма реєстрації буде додана пізніше");
});

renderProducts();
renderCart();
