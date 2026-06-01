const products = [
    {
        id: 1,
        name: "Tênis Esportivo",
        price: 199.90,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
        id: 2,
        name: "Relógio Moderno",
        price: 299.90,
        image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d"
    },
    {
        id: 3,
        name: "Jaqueta Estilosa",
        price: 249.90,
        image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
    }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

function renderProducts() {
    products.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("product");

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>R$ ${product.price}</p>
            <button onclick="addToCart(${product.id})">Adicionar ao Carrinho</button>
        `;

        productList.appendChild(div);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        const li = document.createElement("li");
        li.textContent = `${item.name} - R$ ${item.price}`;
        cartItems.appendChild(li);
    });

    totalElement.textContent = total.toFixed(2);
    cartCount.textContent = cart.length;
}

renderProducts();