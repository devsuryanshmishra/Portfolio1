// Mobile Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');

    if (nav.classList.contains('open')) {
        menuBtn.textContent = '✕';
    } else {
        menuBtn.textContent = '☰';
    }
});


// Close Menu When Clicking Navigation Links
document.querySelectorAll('#nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuBtn.textContent = '☰';
    });
});


// Add to Order Functionality
let order = [];

document.querySelectorAll('.add-btn').forEach(button => {

    button.addEventListener('click', () => {

        // Get Product Name
        const productName = button.dataset.item;

        // Add Product to Order
        order.push(productName);

        // Show Order Message
        document.getElementById('orderStatus').textContent =
            `Added ${productName}! Items in your sample order: ${order.length}`;

        // Change Button Text
        button.textContent = 'Added ✓';

        // Reset Button Text
        setTimeout(() => {
            button.textContent = 'Add to order +';
        }, 1200);

    });

});


// Automatic Copyright Year
document.getElementById('year').textContent =
    new Date().getFullYear();