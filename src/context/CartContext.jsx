import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const storedCart = localStorage.getItem('nami_cart');
            return storedCart ? JSON.parse(storedCart) : [];
        } catch (error) {
            console.error('Error reading cart from localStorage', error);
            return [];
        }
    });

    const [customerName, setCustomerName] = useState(() => {
        try {
            return localStorage.getItem('nami_customer_name') || '';
        } catch (error) {
            return '';
        }
    });

    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('nami_cart', JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
        localStorage.setItem('nami_customer_name', customerName);
    }, [customerName]);

    const addToCart = (item, quantity = 1, notes = '') => {
        setCartItems(prev => {
            // Find if the exact same item already exists (same name and price)
            const existingItemIndex = prev.findIndex(i =>
                i.name === item.name &&
                i.price === item.price &&
                i.notes === notes
            );

            if (existingItemIndex > -1) {
                // Item exists, increment quantity
                const newCart = [...prev];
                newCart[existingItemIndex].quantity += quantity;
                return newCart;
            }

            // New item, add to cart
            return [...prev, { ...item, quantity, notes, cartId: Date.now() }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (index) => {
        setCartItems(prev => prev.filter((_, i) => i !== index));
    };

    const updateQuantity = (index, delta) => {
        setCartItems(prev => {
            const newCart = [...prev];
            const newQuantity = newCart[index].quantity + delta;
            if (newQuantity < 1) return prev;
            newCart[index].quantity = newQuantity;
            return newCart;
        });
    };

    const clearCart = () => setCartItems([]);

    const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            isCartOpen,
            setIsCartOpen,
            cartTotal,
            cartCount,
            customerName,
            setCustomerName
        }}>
            {children}
        </CartContext.Provider>
    );
};
