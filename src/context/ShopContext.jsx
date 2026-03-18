import React, { createContext, useContext, useState, useEffect } from 'react';

const ShopContext = createContext();

export function ShopProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const [cart, setCart] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    // Cart Functions
    const addToCart = (product, configuration = null) => {
        setCart(prev => [...prev, { ...product, configuration, cartId: Date.now() }]);
    };

    const removeFromCart = (cartId) => {
        setCart(prev => prev.filter(item => item.cartId !== cartId));
    };

    const cartCount = cart.length;
    const cartTotal = cart.reduce((acc, item) => {
        const priceStr = item.price.replace('$', '');
        return acc + parseFloat(priceStr);
    }, 0).toFixed(2);

    // Auth Functions
    const login = (userData) => {
        setIsLoggedIn(true);
        setUser(userData);
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUser(null);
    };

    return (
        <ShopContext.Provider value={{
            isLoggedIn, user, login, logout,
            cart, addToCart, removeFromCart, cartCount, cartTotal,
            searchQuery, setSearchQuery
        }}>
            {children}
        </ShopContext.Provider>
    );
}

export const useShop = () => useContext(ShopContext);
