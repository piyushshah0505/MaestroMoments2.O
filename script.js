/*************************
 * CART DATA
 *************************/
let cart = [];
let total = 0;

/*************************
 * ADD SERVICE TO CART
 *************************/
function addToCart(serviceName, pricePerHour, button) {

    const card = button.parentElement;
    const durationInput = card.querySelector('.duration');
    let hours = parseInt(durationInput.value);

    if (!hours || hours < 1) {
        alert("Please enter a valid duration (minimum 1 hour).");
        return;
    }

    const itemTotal = pricePerHour * hours;

    cart.push({
        serviceName,
        pricePerHour,
        hours,
        itemTotal
    });

    updateCartUI();
}

/*************************
 * UPDATE CART UI & TOTAL
 *************************/
function updateCartUI() {

    const cartDiv = document.getElementById("cart");
    const totalSpan = document.getElementById("cartTotal");

    cartDiv.innerHTML = "";
    total = 0;

    if (cart.length === 0) {
        cartDiv.innerHTML = "<p>Your cart is empty.</p>";
        totalSpan.innerText = "0";
        return;
    }

    cart.forEach((item, index) => {

        total += item.itemTotal;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <span>
                <strong>${item.serviceName}</strong><br>
                ${item.hours} hour(s) × ₹${item.pricePerHour}
            </span>
            <span>
                ₹${item.itemTotal}
                <button onclick="removeFromCart(${index})">❌</button>
            </span>
        `;

        cartDiv.appendChild(cartItem);
    });

    totalSpan.innerText = total;
}

/*************************
 * REMOVE ITEM FROM CART
 *************************/
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

/*************************
 * DOWNLOAD BOOKING
 *************************/
function downloadBooking() {

    if (cart.length === 0) {
        alert("Your cart is empty. Please add services first.");
        return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    /* VALIDATION */
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[6-9]\d{9}$/;

    if (!name || !email || !phone) {
        alert("Please fill all contact details.");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!phonePattern.test(phone)) {
        alert("Please enter a valid 10-digit Indian mobile number.");
        return;
    }

    let servicesText = "";
    cart.forEach(item => {
        servicesText += `- ${item.serviceName} | ${item.hours} hr(s) × ₹${item.pricePerHour} = ₹${item.itemTotal}\n`;
    });

    const bookingText = `
MAESTRO MOMENTS - BOOKING DETAILS
--------------------------------

Customer Details
----------------
Name    : ${name}
Email   : ${email}
Phone   : ${phone}
Message : ${message}

Selected Services
-----------------
${servicesText}

TOTAL AMOUNT
------------
₹${total}

Thank you for choosing Maestro Moments!
`;

    const blob = new Blob([bookingText], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Maestro_Moments_Booking.txt";
    link.click();
}

/*************************
 * OPTIONAL: CLEAR CART
 *************************/
function clearCart() {
    cart = [];
    updateCartUI();
}
