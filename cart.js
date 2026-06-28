const cartItems = document.getElementById("cartItems");
const billSummary = document.getElementById("billSummary");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let totalPrice = 0;

if (cart.length > 0) {

    cart.forEach((product, index) => {

        totalPrice += product.price;

        cartItems.innerHTML += `
            <div class="card">
                <img src="${product.thumbnail}" alt="${product.title}">

                <h2>${product.title}</h2>

                <p>₹ ${product.price}</p>

                <p>${"⭐".repeat(Math.round(product.rating))}</p>

                <p>Quantity : 1</p>

                <button onclick="removeCart(${index})">Remove</button>

            </div>
        `;
    });

    billSummary.innerHTML = `
        <div class="bill">
            <h2>Bill Summary</h2>

            <p>Total Items : ${cart.length}</p>

            <p>Total Price : ₹ ${totalPrice.toFixed(2)}</p>

            <h3>Grand Total : ₹ ${totalPrice.toFixed(2)}</h3>
        </div>
    `;

} else {

    cartItems.innerHTML = "<h2>Cart is Empty</h2>";

}

function removeCart(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    location.reload();

}