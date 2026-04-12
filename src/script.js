/* ============================================== */
/* BUSINESS CONFIGURATION */
/* UPDATE YOUR BUSINESS INFO HERE */
/* ============================================== */
const BUSINESS_CONFIG = {
    name: "Sweet Delights",
    email: "orders@sweetdelights.lk",  // CHANGE THIS to your email
    whatsapp: "+94771234567"            // CHANGE THIS to your WhatsApp number (include country code)
};

/* ============================================== */
/* CAKES DATA */
/* Add, remove, or edit your cakes here */
/* Each cake is an object with properties */
/* ============================================== */
const CAKES = [
    {
        id: 1,
        name: "Classic Chocolate Fudge",
        description: "Rich, moist chocolate cake layered with smooth chocolate ganache",
        price: "Rs. 3,500",  // EDIT PRICE HERE
        sizes: ["6 inch", "8 inch", "10 inch"],
        // REPLACE IMAGE URL with your own cake photo
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80&auto=format"
    },
    {
        id: 2,
        name: "Vanilla Dream",
        description: "Light vanilla sponge with fresh cream and seasonal berries",
        price: "Rs. 3,200",  // EDIT PRICE HERE
        sizes: ["6 inch", "8 inch", "10 inch"],
        image: "https://images.unsplash.com/photo-1588195538326-c5b1e5b80a1b?w=800&q=80&auto=format"
    },
    {
        id: 3,
        name: "Red Velvet Romance",
        description: "Signature red velvet with cream cheese frosting",
        price: "Rs. 4,000",  // EDIT PRICE HERE
        sizes: ["6 inch", "8 inch", "10 inch"],
        image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800&q=80&auto=format"
    },
    {
        id: 4,
        name: "Lemon Bliss",
        description: "Zesty lemon cake with tangy lemon curd filling",
        price: "Rs. 3,800",  // EDIT PRICE HERE
        sizes: ["6 inch", "8 inch"],
        image: "https://images.unsplash.com/photo-1519869325930-281384150729?w=800&q=80&auto=format"
    },
    {
        id: 5,
        name: "Carrot Spice",
        description: "Moist carrot cake with walnuts and cream cheese frosting",
        price: "Rs. 3,600",  // EDIT PRICE HERE
        sizes: ["6 inch", "8 inch", "10 inch"],
        image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80&auto=format"
    },
    {
        id: 6,
        name: "Triple Berry Delight",
        description: "White cake layered with strawberry, raspberry, and blueberry compote",
        price: "Rs. 4,200",  // EDIT PRICE HERE
        sizes: ["8 inch", "10 inch"],
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80&auto=format"
    }

    // TO ADD MORE CAKES:
    // Copy the block above and paste here, then edit the details
    // Make sure to add a comma after the previous cake
    // Example:
    // ,
    // {
    //     id: 7,
    //     name: "Your New Cake",
    //     description: "Description here",
    //     price: "Rs. 3,000",
    //     sizes: ["6 inch", "8 inch"],
    //     image: "your-image-url-here"
    // }
];

/* ============================================== */
/* RENDER CAKES FUNCTION */
/* This creates the cake cards on the page */
/* Runs automatically when page loads */
/* ============================================== */
function renderCakes() {
    // Get the grid container where cakes will be displayed
    const grid = document.getElementById('cakes-grid');

    // Create HTML for each cake
    const cakesHTML = CAKES.map((cake, index) => {
        // Calculate stagger class (max 4)
        const staggerClass = `stagger-${Math.min(index + 1, 4)}`;

        return `
            <div onclick="openOrderModalWithCake('${cake.name.replace(/'/g, "\\'")}')" class="cake-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl cursor-pointer animate-fade-in-up ${staggerClass}">
                <!-- Cake Image -->
                <div class="h-72 overflow-hidden bg-sand">
                    <img 
                        src="${cake.image}" 
                        alt="${cake.name}" 
                        class="w-full h-full object-cover"
                        loading="lazy"
                        onload="this.classList.add('loaded')"
                    >
                </div>
                
                <!-- Cake Details -->
                <div class="p-8">
                    <!-- Cake Name -->
                    <h4 class="text-2xl font-semibold text-brown-800 mb-3">${cake.name}</h4>
                    
                    <!-- Cake Description -->
                    <p class="text-brown-700 mb-4 leading-relaxed">${cake.description}</p>
                    
                    <!-- Price and Order Button -->
                    <div class="flex justify-between items-center">
                        <span class="text-2xl font-bold text-brown-400">${cake.price}</span>
                        <button class="text-gold hover:text-brown-400 font-semibold flex items-center gap-2">
                            Order Now
                            <!-- Arrow Icon -->
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join(''); // Join all cake cards into one string

    // Insert the HTML into the page
    grid.innerHTML = cakesHTML;

    // Populate the cake dropdown in the order form
    populateCakeDropdown();
}

/* ============================================== */
/* POPULATE CAKE DROPDOWN */
/* Fills the "Select Cake" dropdown in order form */
/* ============================================== */
function populateCakeDropdown() {
    // Get the dropdown element
    const cakeSelect = document.querySelector('#orderForm select[name="cake"]');

    // Create options for each cake
    const optionsHTML = CAKES.map(cake =>
        `<option value="${cake.name}">${cake.name}</option>`
    ).join('');

    // Insert options into dropdown
    cakeSelect.innerHTML = '<option value="">Choose a cake...</option>' + optionsHTML;
}

/* ============================================== */
/* MODAL FUNCTIONS */
/* Open and close popup forms */
/* ============================================== */

/**
 * Open a modal by its ID
 * @param {string} modalId - The ID of the modal to open (e.g., 'orderModal')
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);

    // Show the modal
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    // Prevent scrolling on the page when modal is open
    document.body.style.overflow = 'hidden';
}

/**
 * Close a modal by its ID
 * @param {string} modalId - The ID of the modal to close
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);

    // Hide the modal
    modal.classList.add('hidden');
    modal.classList.remove('flex');

    // Re-enable scrolling on the page
    document.body.style.overflow = 'auto';
}

/**
 * Close modal when clicking outside of it
 * This runs automatically for all modals
 */
function setupModalClickOutside() {
    // Get all modal overlays
    const modals = document.querySelectorAll('.modal-overlay');

    modals.forEach(modal => {
        modal.addEventListener('click', function (event) {
            // If clicking directly on the overlay (not the content inside)
            if (event.target === this) {
                closeModal(this.id);
            }
        });
    });
}

/* ============================================== */
/* FORM SUBMISSION HANDLERS */
/* Handle order form and custom cake form */
/* ============================================== */

/**
 * Handle Order Form Submission
 * Opens email with order details
 */
function setupOrderForm() {
    const orderForm = document.getElementById('orderForm');

    orderForm.addEventListener('submit', function (event) {
        // Prevent default form submission
        event.preventDefault();

        // Get form data
        const formData = new FormData(this);

        // Create email body with all order details
        const emailBody = `
New Cake Order!

Customer Details:
- Name: ${formData.get('name')}
- Email: ${formData.get('email')}
- Phone: ${formData.get('phone')}

Order Details:
- Cake: ${formData.get('cake')}
- Size: ${formData.get('size')}
- Delivery Date: ${formData.get('deliveryDate')}
- Special Requests: ${formData.get('message') || 'None'}
        `.trim();

        // Create email subject
        const subject = `New Cake Order - ${formData.get('cake')}`;

        // Open email client with pre-filled information
        window.location.href = `mailto:${BUSINESS_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

        // Close the modal
        closeModal('orderModal');

        // Reset the form
        this.reset();

        // Optional: Show success message
        // You can uncomment this to add a thank you message
        alert('Thank you! Your order form will open in your email.');
    });
}

/**
 * Handle Custom Cake Form Submission
 * Opens email with custom cake request details
 */
function setupCustomForm() {
    const customForm = document.getElementById('customForm');

    customForm.addEventListener('submit', function (event) {
        // Prevent default form submission
        event.preventDefault();

        // Get form data
        const formData = new FormData(this);

        // Create email body with all custom cake details
        const emailBody = `
Custom Cake Request!

Customer Details:
- Name: ${formData.get('name')}
- Email: ${formData.get('email')}
- Phone: ${formData.get('phone')}

Cake Requirements:
- Occasion: ${formData.get('occasion')}
- Preferred Flavor: ${formData.get('flavor') || 'Not specified'}
- Size: ${formData.get('size') || 'Not specified'}
- Servings: ${formData.get('servings') || 'Not specified'}
- Budget: ${formData.get('budget') || 'Not specified'}
- Delivery Date: ${formData.get('deliveryDate')}

Description:
${formData.get('description')}
        `.trim();

        // Create email subject
        const subject = `Custom Cake Request - ${formData.get('occasion')}`;

        // Open email client with pre-filled information
        window.location.href = `mailto:${BUSINESS_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

        // Close the modal
        closeModal('customModal');

        // Reset the form
        this.reset();

        // Optional: Show success message
        alert('Thank you! Your custom request will open in your email.');
    });
}

/* ============================================== */
/* DATE VALIDATION */
/* Set minimum delivery date to tomorrow */
/* ============================================== */
function setupDateValidation() {
    // Get tomorrow's date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Format as YYYY-MM-DD for input[type="date"]
    const minDate = tomorrow.toISOString().split('T')[0];

    // Set minimum date on all delivery date inputs
    const dateInputs = document.querySelectorAll('input[name="deliveryDate"]');
    dateInputs.forEach(input => {
        input.setAttribute('min', minDate);
    });
}

/* ============================================== */
/* SMOOTH SCROLLING */
/* Smooth scroll when clicking navigation links */
/* ============================================== */
function setupSmoothScrolling() {
    // Get all anchor links that start with #
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();

            // Get the target section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Scroll to section smoothly
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ============================================== */
/* INITIALIZE EVERYTHING */
/* This runs when the page loads */
/* ============================================== */
document.addEventListener('DOMContentLoaded', function () {
    console.log('🎂 Sweet Delights website loaded!');

    // Render all cakes on the page
    renderCakes();

    // Setup modal click-outside-to-close
    setupModalClickOutside();

    // Setup form submissions
    setupOrderForm();
    setupCustomForm();

    // Setup date validation
    setupDateValidation();

    // Setup smooth scrolling
    setupSmoothScrolling();

    console.log('✅ All features initialized!');
});

/* ============================================== */
/* UTILITY FUNCTIONS */
/* Extra helpful functions you can use */
/* ============================================== */

/**
 * Format price in Sri Lankan Rupees
 * @param {number} amount - The price amount
 * @returns {string} Formatted price (e.g., "Rs. 3,500")
 */
function formatPrice(amount) {
    return `Rs. ${amount.toLocaleString('en-LK')}`;
}

/**
 * Validate phone number (Sri Lankan format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid, false otherwise
 */
function isValidPhoneNumber(phone) {
    // Sri Lankan phone numbers: +94 followed by 9 digits
    const regex = /^(\+94|0)?[0-9]{9}$/;
    return regex.test(phone.replace(/\s/g, ''));
}

/**
 * Get cake by ID
 * @param {number} id - Cake ID
 * @returns {object|null} Cake object or null if not found
 */
function getCakeById(id) {
    return CAKES.find(cake => cake.id === id) || null;
}

/**
 * Filter cakes by price range
 * @param {number} minPrice - Minimum price
 * @param {number} maxPrice - Maximum price
 * @returns {array} Array of cakes within price range
 */
function filterCakesByPrice(minPrice, maxPrice) {
    return CAKES.filter(cake => {
        // Extract number from price string (e.g., "Rs. 3,500" -> 3500)
        const price = parseInt(cake.price.replace(/[^0-9]/g, ''));
        return price >= minPrice && price <= maxPrice;
    });
}

/* ============================================== */
/* CONSOLE TIPS */
/* Helpful messages for developers */
/* ============================================== */
console.log('%c🎂 Sweet Delights Cake Shop', 'font-size: 20px; font-weight: bold; color: #d4a574;');
console.log('%cTo customize this site:', 'font-size: 14px; color: #666;');
console.log('1. Update BUSINESS_CONFIG with your email and WhatsApp');
console.log('2. Edit CAKES array to add/remove/modify cakes');
console.log('3. Replace image URLs with your own cake photos');
console.log('4. Customize colors in tailwind.config.js');
console.log('5. Deploy to Vercel or Netlify!');

/* ============================================== */
/* GLOBAL EXPORTS FOR ES MODULE */
/* Expose functions to window so they can be called from HTML */
/* ============================================== */
window.openModal = openModal;
window.closeModal = closeModal;

/**
 * Open order modal and pre-select a specific cake
 * @param {string} cakeName - Name of the cake to select
 */
window.openOrderModalWithCake = function(cakeName) {
    // Open the modal
    openModal('orderModal');
    
    // Find the select element and set its value
    const cakeSelect = document.querySelector('#orderForm select[name="cake"]');
    if (cakeSelect) {
        cakeSelect.value = cakeName;
    }
};