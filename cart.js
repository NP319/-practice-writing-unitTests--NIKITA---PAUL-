// cart.js
function addItem(cart, item, qty) {
    if (!cart || typeof cart !== 'object') throw new Error('Invalid cart');
    if (!item || typeof item !== 'string') throw new Error('Invalid item');
    if (typeof qty !== 'number' || qty < 0) throw new Error('Invalid quantity');

    cart[item] = (cart[item] || 0) + qty;
}

function removeItem(cart, item) {
    if (!cart[item]) throw new Error('Item not in cart');
    delete cart[item];
}

function getTotalItems(cart) {
    return Object.values(cart).reduce((sum, q) => sum + q, 0);
}

module.exports = { addItem, removeItem, getTotalItems };
