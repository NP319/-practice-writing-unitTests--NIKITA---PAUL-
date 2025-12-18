const { addItem, removeItem, getTotalItems } = require('../cart');

describe('Shopping Cart', () => {
    let cart;

    beforeEach(() => {
        cart = {};
    });

    // addItem
    test('adds new item', () => {
        addItem(cart, 'apple', 3);
        expect(cart.apple).toBe(3);
    });

    test('negative quantity throws error', () => {
        expect(() => addItem(cart, 'apple', -1)).toThrow();
    });

    test('zero quantity works', () => {
        addItem(cart, 'apple', 0);
        expect(cart.apple).toBe(0);
    });

    // removeItem
    test('removes existing item', () => {
        cart.apple = 2;
        removeItem(cart, 'apple');
        expect(cart.apple).toBeUndefined();
    });

    test('removing missing item throws error', () => {
        expect(() => removeItem(cart, 'banana')).toThrow();
    });

    test('remove last item', () => {
        cart.apple = 1;
        removeItem(cart, 'apple');
        expect(Object.keys(cart).length).toBe(0);
    });

    // getTotalItems
    test('calculates total', () => {
        cart.apple = 2;
        cart.banana = 3;
        expect(getTotalItems(cart)).toBe(5);
    });

    test('empty cart returns zero', () => {
        expect(getTotalItems(cart)).toBe(0);
    });

    test('large quantities', () => {
        cart.apple = 1000;
        cart.banana = 2000;
        expect(getTotalItems(cart)).toBe(3000);
    });
});
