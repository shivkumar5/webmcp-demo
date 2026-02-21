import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { CartItem, Address, Payment } from '../types';
import { PRODUCTS } from '../data/products';

interface StoreContextValue {
    cart: CartItem[];
    address: Address | null;
    payment: Payment | null;
    showToast: boolean;
    addToCart: (productId: string) => void;
    setAddress: (addr: Address) => void;
    setPayment: (pay: Payment) => void;
    completeOrder: () => void;
    cartItemCount: number;
    cartTotal: number;
    hideToast: () => void;
    clearCart: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [address, setAddress] = useState<Address | null>(null);
    const [payment, setPayment] = useState<Payment | null>(null);
    const [showToast, setShowToast] = useState(false);

    const addToCart = useCallback((productId: string) => {
        setCart(prev => {
            const existing = prev.find(item => item.product.id === productId);
            if (existing) {
                return prev.map(item => item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item);
            }
            const product = PRODUCTS.find(p => p.id === productId);
            if (product) {
                return [...prev, { product, quantity: 1 }];
            }
            return prev;
        });

        setShowToast(true);
    }, []);

    const hideToast = useCallback(() => setShowToast(false), []);

    const completeOrder = useCallback(() => {
        // Optional logic to finalize the order tracking side effects
    }, []);

    const clearCart = useCallback(() => {
        setCart([]);
        setAddress(null);
        setPayment(null);
    }, []);

    const cartItemCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
    const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0), [cart]);

    const value = useMemo(() => ({
        cart,
        address,
        payment,
        showToast,
        addToCart,
        setAddress,
        setPayment,
        completeOrder,
        cartItemCount,
        cartTotal,
        hideToast,
        clearCart
    }), [cart, address, payment, showToast, addToCart, cartItemCount, cartTotal, hideToast, completeOrder, clearCart]);

    return (
        <StoreContext.Provider value={ value }>
            { children }
        </StoreContext.Provider>
    );
}

export function useStore() {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return context;
}
