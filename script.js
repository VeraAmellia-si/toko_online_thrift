let cartCount = 0;

function addToCart() {
    // Increment badge
    cartCount++;
    const badge = document.getElementById('cart-badge');
    badge.innerText = cartCount > 99 ? '99+' : cartCount;

    // Show toast
    const toast = document.getElementById('toast');
    toast.classList.add('show');

    // Hide toast after 2 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Navigation active state toggler
document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
});
