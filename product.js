let product = {};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const productDetails = document.getElementById("productDetails");

async function getProduct() {
    try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        product = await response.json();

        productDetails.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}" width="300">

            <div>
                <h2>${product.title}</h2>

                <p>${product.description}</p>

                <h3>₹ ${product.price}</h3>

                <p>${"⭐".repeat(Math.round(product.rating))}</p>

                <p><b>Brand:</b> ${product.brand}</p>

                <p><b>Category:</b> ${product.category}</p>

                <button onclick="addToCart()">Add to Cart</button>
            </div>
        `;
    } catch (error) {
        console.log(error);
    }
}

getProduct();

function addToCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added Successfully");

    window.location.href = "index.html";
}