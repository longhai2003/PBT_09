const products = [
    { id:1, name:"iPhone 16", price:25000000, category:"phone", image:"https://placehold.co/200", rating:4.5 },
    { id:2, name:"Samsung S24", price:22000000, category:"phone", image:"https://placehold.co/200", rating:4.4 },
    { id:3, name:"Macbook", price:45000000, category:"laptop", image:"https://placehold.co/200", rating:4.8 },
    { id:4, name:"Dell XPS", price:35000000, category:"laptop", image:"https://placehold.co/200", rating:4.7 },
    { id:5, name:"iPad", price:17000000, category:"tablet", image:"https://placehold.co/200", rating:4.6 },
    { id:6, name:"Xiaomi Pad", price:8000000, category:"tablet", image:"https://placehold.co/200", rating:4.2 },
    { id:7, name:"Airpods", price:7000000, category:"accessory", image:"https://placehold.co/200", rating:4.3 },
    { id:8, name:"Galaxy Buds", price:3500000, category:"accessory", image:"https://placehold.co/200", rating:4.1 }
];

let cartCount = 0;

const app = document.querySelector("#app");

app.innerHTML = `
    <div class="controls">
        <input type="text" id="search" placeholder="Search">
        
        <select id="sort">
            <option value="">Sort</option>
            <option value="asc">Price ASC</option>
            <option value="desc">Price DESC</option>
        </select>

        <button data-category="all">All</button>
        <button data-category="phone">Phone</button>
        <button data-category="laptop">Laptop</button>

        <button id="darkBtn">Dark Mode</button>

        🛒 <span id="cartBadge">0</span>
    </div>

    <div class="products" id="products"></div>
`;

const productsContainer = document.querySelector("#products");

renderProducts(products);

function renderProducts(items){

    productsContainer.innerHTML = "";

    items.forEach(product => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>${product.price.toLocaleString()}đ</p>
            <button class="detail-btn">Chi tiết</button>
            <button class="cart-btn">Thêm giỏ</button>
        `;

        card.querySelector(".detail-btn")
        .addEventListener("click", function(){

            openModal(product);
        });

        card.querySelector(".cart-btn")
        .addEventListener("click", function(){

            cartCount++;

            document.querySelector("#cartBadge")
            .textContent = cartCount;
        });

        productsContainer.appendChild(card);
    });
}

document.querySelector("#search")
.addEventListener("input", function(){

    const keyword = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    renderProducts(filtered);
});

document.querySelector("#sort")
.addEventListener("change", function(){

    let sorted = [...products];

    if(this.value === "asc"){
        sorted.sort((a,b) => a.price - b.price);
    }

    if(this.value === "desc"){
        sorted.sort((a,b) => b.price - a.price);
    }

    renderProducts(sorted);
});

document.querySelectorAll("[data-category]")
.forEach(button => {

    button.addEventListener("click", function(){

        const category = button.dataset.category;

        if(category === "all"){
            renderProducts(products);
            return;
        }

        const filtered = products.filter(product =>
            product.category === category
        );

        renderProducts(filtered);
    });

});

document.querySelector("#darkBtn")
.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");
});

function openModal(product){

    const modal = document.createElement("div");

    modal.classList.add("modal");

    modal.innerHTML = `
        <div class="modal-content">
            <h2>${product.name}</h2>
            <p>Price: ${product.price.toLocaleString()}đ</p>
            <p>Rating: ${product.rating}</p>

            <button id="closeModal">Close</button>
        </div>
    `;

    document.body.appendChild(modal);

    document.querySelector("#closeModal")
    .addEventListener("click", function(){

        modal.remove();
    });
}