const productContainer = document.getElementById("products");

async function getProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products?limit=194");
        const data = await response.json();

        console.log(data);
        data.products.forEach((product) => {
    productContainer.innerHTML += `
        <div class="card" onclick="goToProduct(${product.id})">
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>₹ ${product.price}</p>
            <p>${"⭐".repeat(Math.round(product.rating))}</p>
        </div>
    `;
});
    } catch (error) {
        console.log("Error:", error);
    }
}

getProducts();
function goToProduct(id) {
    window.location.href = `product.html?id=${id}`;
}