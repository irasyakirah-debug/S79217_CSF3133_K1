
// store.js

// Shopping Cart
let cart = [];


// 1. Add Products to Cart
const addButtons = document.querySelectorAll(".add-cart");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productName = this.getAttribute("data-name");

        const productPrice = Number(
            this.getAttribute("data-price")
        );

        // Add product to cart
        cart.push({
            name: productName,
            price: productPrice
        });

        // Update cart counter
        updateCart();

        // Show toast notification
        document.getElementById("toastMessage").textContent =
            productName + " added to cart!";

        const toastElement = document.getElementById("cartToast");

        const toast = new bootstrap.Toast(toastElement);

        toast.show();

    });

});


// 2. Update Cart Information
function updateCart() {

    const cartCount = document.getElementById("cartCount");

    const cartItems = document.getElementById("cartItems");

    const cartTotal = document.getElementById("cartTotal");

    // Update quantity
    cartCount.textContent = cart.length;

    // Clear previous items
    cartItems.innerHTML = "";

    let total = 0;

    // Display products
    if (cart.length === 0) {

        cartItems.innerHTML =
            '<li class="list-group-item">Your cart is empty.</li>';

    } else {

        cart.forEach(function(item) {

            const li = document.createElement("li");

            li.className = "list-group-item d-flex justify-content-between";

            li.textContent = item.name;

            const price = document.createElement("span");

            price.textContent = "RM " + item.price.toFixed(2);

            li.appendChild(price);

            cartItems.appendChild(li);

            total += item.price;

        });

    }

    // Update total price
    cartTotal.textContent = total.toFixed(2);

}


// 3. Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (contactForm.checkValidity()) {

        document.getElementById("contactMessage")
            .classList.remove("d-none");

        contactForm.reset();

    } else {

        contactForm.reportValidity();

    }

});
