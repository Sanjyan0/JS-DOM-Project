// 1. Data Structure: Array of available services
const availableServices = [
    {
        id: 1,
        name: "Dry Cleaning",
        price: 200.00,
        image: "./img/Dry Cleaning.jpg"
    },
    {
        id: 2,
        name: "Plumbing Repair",
        price: 450.00,
        image: "img/Plumbing Services.jpg"
    },
    {
        id: 3,
        name: "Electrical Service",
        price: 300.00,
        image: "img/Electrical Services.jpg"
    },
    {
        id: 4,
        name: "Deep Home Cleaning",
        price: 1200.00,
        image: "./img/Deep Home Cleaning.jpg"
    }
];

let cart = [];

const servicesContainer = document.getElementById('services-container');
const cartItemsContainer = document.getElementById('cart-items');
const totalPriceElement = document.getElementById('total-price');
const bookingForm = document.getElementById('booking-form');

// 2. Function to Render Services to the Right Section
function renderServices() {
    servicesContainer.innerHTML = '';

    availableServices.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        
        card.innerHTML = `
            <img src="${service.image}" alt="${service.name}" class="service-image">
            <div class="service-info">
                <h3>${service.name}</h3>
                <p class="service-price">₹${service.price.toFixed(2)}</p>
            </div>
            <div class="service-actions">
                <button class="btn btn-skip">Skip Item</button>
                <button class="btn btn-add" onclick="addToCart(${service.id})">Add Item +</button>
            </div>
        `;
        servicesContainer.appendChild(card);
    });
}

// 3. Function to handle adding items to the cart
function addToCart(serviceId) {
    const serviceToAdd = availableServices.find(s => s.id === serviceId);
    
    if (serviceToAdd) {
        cart.push(serviceToAdd);
        updateCartDisplay();
    }
}

// 4. Function to update the Left Section (Cart & Total)
function updateCartDisplay() {
    cartItemsContainer.innerHTML = '';
    let totalAmount = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">No items have been added.</p>';
    } else {
        cart.forEach((item, index) => {
            totalAmount += item.price;
            
            const cartItemEl = document.createElement('div');
            cartItemEl.className = 'cart-item';
            cartItemEl.innerHTML = `
                <span>${item.name}</span>
                <span>₹${item.price.toFixed(2)}</span>
            `;
            cartItemsContainer.appendChild(cartItemEl);
        });
    }

    totalPriceElement.textContent = `₹${totalAmount.toFixed(2)}`;
}

// 5. Handle Booking Form Submission
bookingForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    if (cart.length === 0) {
        alert("Please add at least one service to your cart before booking.");
        return;
    }

    const name = document.getElementById('fullName').value;
    alert(`Thank you, ${name}! Your booking for ${cart.length} service(s) totaling ${totalPriceElement.textContent} is confirmed.`);

    cart = [];
    updateCartDisplay();
    bookingForm.reset();
});

renderServices();