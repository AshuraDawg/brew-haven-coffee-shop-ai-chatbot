
/* =====================================
   CONTACT FORM FUNCTION
===================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const formStatus = document.getElementById("formStatus");

        if (formStatus) {
            formStatus.textContent =
                "Thank you, " + name + "! Your demo message has been received.";
        }

        contactForm.reset();
    });
}


/* =====================================
   ORDER MODAL
===================================== */

const orderModal = document.getElementById("orderModal");
const orderNowBtn = document.getElementById("orderNowBtn");
const closeOrderBtn = document.getElementById("closeOrderBtn");
const orderForm = document.getElementById("orderForm");
const coffeeChoice = document.getElementById("coffeeChoice");
const quantityInput = document.getElementById("quantity");
const orderTotal = document.getElementById("orderTotal");
const orderStatus = document.getElementById("orderStatus");


function calculateOrderTotal() {
    if (!coffeeChoice || !quantityInput || !orderTotal) return;

    const price = Number(coffeeChoice.value) || 0;
    const quantity = Math.max(1, Number(quantityInput.value) || 1);

    orderTotal.textContent = "₱" + (price * quantity).toFixed(2);
}


function openOrderModal() {
    if (!orderModal) return;

    if (orderForm) {
        orderForm.reset();
    }

    if (orderStatus) {
        orderStatus.textContent = "";
    }

    calculateOrderTotal();
    orderModal.classList.add("show");
}


function closeOrderModal() {
    if (orderModal) {
        orderModal.classList.remove("show");
    }
}


if (orderNowBtn) {
    orderNowBtn.addEventListener("click", openOrderModal);
}

if (closeOrderBtn) {
    closeOrderBtn.addEventListener("click", closeOrderModal);
}

if (orderModal) {
    orderModal.addEventListener("click", function(event) {
        if (event.target === orderModal) {
            closeOrderModal();
        }
    });
}


if (coffeeChoice) {
    coffeeChoice.addEventListener("change", calculateOrderTotal);
}

if (quantityInput) {
    quantityInput.addEventListener("input", calculateOrderTotal);
}


/* =====================================
   ORDER COFFEE BUTTONS
===================================== */

const orderCoffeeButtons = document.querySelectorAll(".order-coffee");

orderCoffeeButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        if (!orderModal || !coffeeChoice) return;

        openOrderModal();

        const selectedName = button.dataset.name;

        const matchingOption = Array.from(coffeeChoice.options).find(
            option => option.dataset.name === selectedName
        );

        if (matchingOption) {
            coffeeChoice.value = matchingOption.value;

            // Same price products are distinguished by name.
            matchingOption.selected = true;

            calculateOrderTotal();
        }
    });
});


/* =====================================
   CONFIRM ORDER FROM ORDER MODAL
===================================== */

if (orderForm) {
    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const customerName = document.getElementById("customerName");
        const selectedCoffee =
            coffeeChoice.options[coffeeChoice.selectedIndex];

        const quantity = Number(quantityInput.value);
        const total = Number(coffeeChoice.value) * quantity;

        if (!customerName.value.trim() || quantity < 1) {
            if (orderStatus) {
                orderStatus.textContent = "Please complete all required fields.";
            }
            return;
        }

        if (orderStatus) {
            orderStatus.textContent =
                "Thank you, " + customerName.value.trim() +
                "! Your demo order for " + quantity +
                " " + selectedCoffee.dataset.name +
                " is ₱" + total.toFixed(2) + ".";
        }

        orderForm.reset();
        calculateOrderTotal();
    });
}


/* =====================================
   VIEW COFFEE DETAILS
===================================== */

const detailButtons = document.querySelectorAll(".view-details");

detailButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".coffee-card");
        const details = card.querySelector(".coffee-details");

        if (!details) return;

        details.classList.toggle("show");

        button.textContent = details.classList.contains("show")
            ? "Show Less"
            : "View Details";
    });
});


/* =====================================
   SHOPPING CART
===================================== */

let cart = [];


/* ADD TO CART */

const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        if (!name || !Number.isFinite(price) || price <= 0) {
            alert("Invalid coffee item. Please check the product button.");
            return;
        }

        const existingItem = cart.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        const originalText = "Add to Cart";
        button.textContent = "Added!";

        setTimeout(function() {
            button.textContent = originalText;
        }, 1000);
    });
});


/* DISPLAY CART ITEMS */

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    const cartMessage = document.getElementById("cartMessage");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function(item, index) {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        const itemInfo = document.createElement("div");

        const itemName = document.createElement("h4");
        itemName.textContent = item.name;

        const itemQuantity = document.createElement("p");
        itemQuantity.textContent =
            "₱" + item.price.toFixed(2) + " × " + item.quantity;

        itemInfo.appendChild(itemName);
        itemInfo.appendChild(itemQuantity);

        const itemActions = document.createElement("div");

        const itemSubtotal = document.createElement("strong");
        itemSubtotal.textContent = "₱" + subtotal.toFixed(2);

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            removeCartItem(index);
        });

        itemActions.appendChild(itemSubtotal);
        itemActions.appendChild(removeButton);

        cartItem.appendChild(itemInfo);
        cartItem.appendChild(itemActions);

        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = "₱" + total.toFixed(2);

    if (cartMessage && cart.length === 0) {
        cartMessage.textContent = "";
    }
}


/* REMOVE CART ITEM */

function removeCartItem(index) {
    cart.splice(index, 1);
    updateCart();
}


/* CLEAR CART */

const clearCartBtn = document.getElementById("clearCartBtn");

if (clearCartBtn) {
    clearCartBtn.addEventListener("click", function() {

        const cartMessage = document.getElementById("cartMessage");

        if (cart.length === 0) {
            if (cartMessage) {
                cartMessage.textContent = "Your cart is already empty.";
            }
            return;
        }

        cart = [];
        updateCart();

        if (cartMessage) {
            cartMessage.textContent = "Your cart has been cleared.";
        }
    });
}


/* =====================================
   CHECKOUT WITH CENTER POPUP
===================================== */

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");


if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function() {

        const customerNameInput =
            document.getElementById("cartCustomerName");

        const cartMessage =
            document.getElementById("cartMessage");

        const customerName = customerNameInput.value.trim();

        // Validate customer name.
        if (!customerName) {
            cartMessage.textContent =
                "Please enter the customer name first.";

            customerNameInput.focus();
            return;
        }

        // Validate cart.
        if (cart.length === 0) {
            cartMessage.textContent =
                "Your cart is empty. Please add coffee first.";

            return;
        }

        const thankYouName =
            document.getElementById("thankYouName");

        const checkoutOrderSummary =
            document.getElementById("checkoutOrderSummary");

        const checkoutFinalTotal =
            document.getElementById("checkoutFinalTotal");

        let total = 0;

        checkoutOrderSummary.innerHTML = "";

        // Add customer name.
        thankYouName.textContent =
            "Thank you, " + customerName + "!";

        // Build order receipt.
        cart.forEach(function(item) {

            const subtotal = item.price * item.quantity;
            total += subtotal;

            const line = document.createElement("p");

            line.textContent =
                item.name + " × " + item.quantity +
                " — ₱" + subtotal.toFixed(2);

            checkoutOrderSummary.appendChild(line);
        });

        checkoutFinalTotal.textContent =
            "₱" + total.toFixed(2);

        // Show popup.
        checkoutModal.classList.add("show");

        // Clear cart after successful checkout.
        cart = [];
        updateCart();

        customerNameInput.value = "";
        cartMessage.textContent = "";
    });
}


/* =====================================
   CLOSE CHECKOUT POPUP
===================================== */

if (closeCheckoutBtn) {
    closeCheckoutBtn.addEventListener("click", function() {
        checkoutModal.classList.remove("show");
    });
}


if (checkoutModal) {
    checkoutModal.addEventListener("click", function(event) {
        if (event.target === checkoutModal) {
            checkoutModal.classList.remove("show");
        }
    });
}


/* =====================================
   INITIALIZE CART
===================================== */

updateCart();
calculateOrderTotal();
