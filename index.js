console.log('Cart script loaded');


function getCart() {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}


const CART_BANNER_DURATION = 2000; // ms

function showBanner(message, type = 'success') {
    let banner = document.getElementById('cart-banner');

    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'cart-banner';
        banner.className = 'alert cart-banner';
        document.body.appendChild(banner);
    }

    banner.className = `alert alert-${type} cart-banner`;
    banner.textContent = message;

    banner.classList.add('show');
    setTimeout(() => {
        banner.classList.remove('show');
    }, CART_BANNER_DURATION);
}


function renderCart() {
    const summary = document.getElementById('orderSummary');
    if (!summary) return;

    const cart = getCart();

    if (cart.length === 0) {
        summary.innerHTML = '<p>Your cart is currently empty.</p>';
        return;
    }

    let subtotal = 0;
    let itemsHtml = '';

    cart.forEach((item, index) => {
        subtotal += item.price;

        itemsHtml += `
            <div class="d-flex justify-content-between align-items-center mb-2">
                <div>
                    <span>${item.name}</span>
                    <div class="text-muted small">$${item.price.toFixed(2)}</div>
                </div>
                <button
                    type="button"
                    class="btn btn-sm btn-outline-danger remove-from-cart"
                    data-index="${index}"
                    aria-label="Remove ${item.name} from cart"
                >
                    &times;
                </button>
            </div>
        `;
    });

    const taxRate = 0.06;
    const tax = subtotal * taxRate;
    const total = subtotal + tax;

    summary.innerHTML = `
        ${itemsHtml}
        <hr>
        <div class="d-flex justify-content-between">
            <strong>Subtotal</strong>
            <strong>$${subtotal.toFixed(2)}</strong>
        </div>
        <div class="d-flex justify-content-between">
            <span>Estimated Tax (6%)</span>
            <span>$${tax.toFixed(2)}</span>
        </div>
        <div class="d-flex justify-content-between">
            <span>Shipping</span>
            <span>Free</span>
        </div>
        <hr>
        <div class="d-flex justify-content-between">
            <strong>Total</strong>
            <strong>$${total.toFixed(2)}</strong>
        </div>
    `;

    attachRemoveHandlers();
}

function attachRemoveHandlers() {
    const buttons = document.querySelectorAll('.remove-from-cart');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index, 10);
            const cart = getCart();

            if (!isNaN(index) && index >= 0 && index < cart.length) {
                const removed = cart.splice(index, 1)[0];
                saveCart(cart);
                renderCart();
                showBanner(`${removed.name} removed from cart.`, 'warning');
            }
        });
    });
}


document.addEventListener('DOMContentLoaded', function () {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    if (addToCartButtons.length > 0) {
        addToCartButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                const item = {
                    id: this.dataset.productId,
                    name: this.dataset.productName,
                    price: parseFloat(this.dataset.productPrice)
                };

                const cart = getCart();
                cart.push(item);
                saveCart(cart);

                showBanner(`${item.name} added to cart.`);
            });
        });
    }

    if (document.getElementById('orderSummary')) {
        renderCart();
    }
});
