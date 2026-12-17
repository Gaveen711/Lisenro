import { setupAfterword } from './afterword.js';
import { initAnimations } from './animations.js';

/* ============================================== */
/* NO DATABASE - ORDERS VIA WHATSAPP / EMAIL */
/* ============================================== */

/* ============================================== */
/* BUSINESS CONFIGURATION */
/* UPDATE YOUR BUSINESS INFO HERE */
/* ============================================== */
const BUSINESS_CONFIG = {
    name: "Lisenro",
    email: "[jacksparrow55711@gmail.com]",  // CHANGE THIS to your email
    whatsapp: "+94764855711"            // CHANGE THIS to your WhatsApp number (include country code)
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
        image: "/images/chocolate-cake.jpg"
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
    },
    {
        id: 7,
        name: "Pistachio Rose",
        description: "Pistachio sponge with rose buttercream, crushed pistachios and rose petals",
        price: "Rs. 4,200",  // EDIT PRICE HERE
        sizes: ["8 inch", "10 inch"],
        image: "/images/pistachio.webp"
    },
    {
        id: 8,
        name: "Salted Caramel",
        description: "Brown sugar sponge with caramel buttercream, soft fudge and sea salt",
        price: "Rs. 4,200",  // EDIT PRICE HERE
        sizes: ["8 inch", "10 inch"],
        image: "/images/caramel.webp"
    },
    {
        id: 9,
        name: "Mango Coconut",
        description: "Coconut sponge layered with mango cream and topped with fresh mango",
        price: "Rs. 4,200",  // EDIT PRICE HERE
        sizes: ["8 inch", "10 inch"],
        image: "/images/mango.webp"
    },

    // TO ADD MORE CAKES:
    // Copy the block above and paste here, then edit the details
    // Make sure to add a comma after the previous cake
    // Example:
    // ,
    // {
    //     id: 10,
    //     name: "Your New Cake",
    //     description: "Description here",
    //     price: "Rs. 3,000",
    //     sizes: ["6 inch", "8 inch"],
    //     image: "your-image-url-here"
    // }
];

function openModal(id) {
    const dialog = document.getElementById(id);
    dialog.showModal();
    dialog.scrollTop = 0;
}

function closeModal(id) {
    document.getElementById(id).close();
}

function openOrderModalWithCake(name) {
    document.querySelector('#orderForm select[name="cake"]').value = name;
    openModal('orderModal');
}

function setupNavigation() {
    const menu = document.getElementById('mobile-menu');
    document.querySelector('.masthead > .menu-toggle').addEventListener('click', () => menu.showModal());
    menu.addEventListener('click', event => {
        if (event.target.closest('a,button')) menu.close();
    });
    matchMedia('(min-width: 901px)').addEventListener('change', event => {
        if (event.matches) menu.close();
    });
    for (const dialog of document.querySelectorAll('.cake-dialog')) {
        dialog.addEventListener('click', event => {
            if (event.target === dialog) dialog.close();
        });
    }
}

function renderCakes() {
    const grid = document.getElementById('cakes-grid');
    const item = document.getElementById('cake-item');
    const select = document.getElementById('order-cake');

    for (const cake of CAKES) {
        const card = item.content.firstElementChild.cloneNode(true);
        const image = card.querySelector('img');
        // Serve a card-sized copy of the 5900px original.
        if (cake.image === '/images/chocolate-cake.jpg') {
            image.srcset = '/images/chocolate-cake-1000.webp 1000w';
        }
        image.src = cake.image;
        image.alt = cake.name;
        card.querySelector('h3').textContent = cake.name;
        card.querySelector('p').textContent = cake.description;
        card.querySelector('.cake-action span').textContent = cake.price;
        const button = card.querySelector('button');
        button.setAttribute('aria-label', 'Order now – ' + cake.name);
        button.addEventListener('click', () => openOrderModalWithCake(cake.name));
        grid.append(card);
        select.add(new Option(cake.name, cake.name));
    }

    const [prev, next] = document.querySelectorAll('#cakes .directions button');
    function updateButtons() {
        prev.disabled = grid.scrollLeft <= 1;
        next.disabled = grid.scrollWidth - grid.clientWidth - grid.scrollLeft <= 1;
    }
    function move(direction) {
        if (grid.children.length < 2) return;
        const step = grid.children[1].offsetLeft - grid.children[0].offsetLeft;
        grid.scrollBy({ left: direction * step });
    }
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    grid.addEventListener('scroll', updateButtons, { passive: true });
    new ResizeObserver(updateButtons).observe(grid);
    updateButtons();
}

function setupShowcase() {
    const hero = document.getElementById('hero');
    const stage = hero.querySelector('.stage-photos');
    const photos = [...stage.querySelectorAll('[data-cake]')];
    const order = hero.querySelector('.featured-order');
    const [prev, next] = hero.querySelectorAll('.directions button');
    const slides = CAKES.slice(0, 3);
    const existingPhotos = new Map(photos.map(photo => [Number(photo.dataset.cake), photo]));
    for (const [index, cake] of slides.entries()) {
        let photo = existingPhotos.get(cake.id);
        if (!photo) {
            photo = document.createElement('img');
            photo.src = cake.image;
            photo.alt = cake.name;
            photo.loading = 'lazy';
            photo.decoding = 'async';
            photo.sizes = '(max-width: 600px) 170vw, 100vw';
            photo.dataset.cake = String(cake.id);
            photo.setAttribute('aria-hidden', 'true');
            stage.append(photo);
            photos.push(photo);
        }
        photo.style.setProperty('--image-order', index);
    }
    const meter = hero.querySelector('.slide-meter');
    meter.style.setProperty('--count', slides.length);
    meter.querySelector('.total').textContent = String(slides.length).padStart(2, '0');
    let current = 0;
    let timer;
    const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

    function show(step) {
        current = (current + step + slides.length) % slides.length;
        const cake = slides[current];
        photos.forEach((photo, index) => {
            photo.classList.toggle('current', index === current);
            photo.setAttribute('aria-hidden', String(index !== current));
        });
        meter.querySelector('.position').textContent = String(current + 1).padStart(2, '0');
        meter.style.setProperty('--slide', current);
        order.querySelector('.feature-name').textContent = cake.name;
        order.querySelector('.feature-price').textContent = cake.price;
    }

    function stop() { clearInterval(timer); }
    function start() {
        stop();
        if (!prefersReducedMotion.matches && !document.hidden) {
            timer = setInterval(() => show(1), 4800);
        }
    }
    order.addEventListener('click', () => openOrderModalWithCake(slides[current].name));
    prev.addEventListener('click', () => { show(-1); start(); });
    next.addEventListener('click', () => { show(1); start(); });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);
    hero.addEventListener('focusin', stop);
    hero.addEventListener('focusout', event => {
        if (!hero.contains(event.relatedTarget)) start();
    });
    hero.addEventListener('pointerdown', stop, { passive: true });
    hero.addEventListener('pointerup', start, { passive: true });
    document.addEventListener('visibilitychange', start);
    prefersReducedMotion.addEventListener('change', start);
    let touchStart;
    hero.addEventListener('touchstart', event => {
        touchStart = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    hero.addEventListener('touchend', event => {
        if (!touchStart) return;
        const dx = event.changedTouches[0].clientX - touchStart.clientX;
        const dy = event.changedTouches[0].clientY - touchStart.clientY;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) {
            show(dx < 0 ? 1 : -1);
            start();
        }
        touchStart = null;
    });
    show(0);
    start();
}

function setupOrderForm() {
    const orderForm = document.getElementById('orderForm');

    orderForm.addEventListener('submit', function (event) {
        // Prevent default form submission
        event.preventDefault();

        // Get form data
        const formData = new FormData(this);

        // Build WhatsApp message
        const message = [
            '🎂 *New Cake Order!*',
            '',
            '*Customer Details:*',
            `Name: ${formData.get('name')}`,
            `Email: ${formData.get('email')}`,
            `Phone: ${formData.get('phone')}`,
            '',
            '*Order Details:*',
            `Cake: ${formData.get('cake')}`,
            `Size: ${formData.get('size')}`,
            `Delivery Date: ${formData.get('deliveryDate')}`,
            `Special Requests: ${formData.get('message') || 'None'}`
        ].join('\n');

        // Open WhatsApp with pre-filled message
        const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');

        // Close the modal and reset form
        closeModal('orderModal');
        this.reset();
    });
}

/**
 * Handle Custom Cake Form Submission
 * Sends request via WhatsApp message
 */
function setupCustomForm() {
    const customForm = document.getElementById('customForm');

    customForm.addEventListener('submit', function (event) {
        // Prevent default form submission
        event.preventDefault();

        // Get form data
        const formData = new FormData(this);

        // Build WhatsApp message
        const message = [
            '🎨 *Custom Cake Request!*',
            '',
            '*Customer Details:*',
            `Name: ${formData.get('name')}`,
            `Email: ${formData.get('email')}`,
            `Phone: ${formData.get('phone')}`,
            '',
            '*Cake Requirements:*',
            `Occasion: ${formData.get('occasion')}`,
            `Preferred Flavor: ${formData.get('flavor') || 'Not specified'}`,
            `Size: ${formData.get('size') || 'Not specified'}`,
            `Servings: ${formData.get('servings') || 'Not specified'}`,
            `Budget: ${formData.get('budget') || 'Not specified'}`,
            `Delivery Date: ${formData.get('deliveryDate')}`,
            '',
            '*Description:*',
            formData.get('description')
        ].join('\n');

        // Open WhatsApp with pre-filled message
        const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');

        // Close the modal and reset form
        closeModal('customModal');
        this.reset();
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

// The Handlebars partials invoke these from the order and close buttons.
window.openModal = openModal;
window.closeModal = closeModal;

renderCakes();
setupShowcase();
setupNavigation();
setupOrderForm();
setupCustomForm();
setupDateValidation();
setupAfterword();
initAnimations();