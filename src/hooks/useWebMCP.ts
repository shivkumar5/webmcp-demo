import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

export function useWebMCP() {
    const { cart, addToCart, address, setAddress, payment, setPayment, completeOrder, clearCart } = useStore();
    const navigate = useNavigate();
    const location = useLocation();

    const stateRef = useRef({ cart, addToCart, navigate, location, address, setAddress, payment, setPayment, completeOrder, clearCart });

    useEffect(() => {
        stateRef.current = { cart, addToCart, navigate, location, address, setAddress, payment, setPayment, completeOrder, clearCart };
    }, [cart, addToCart, navigate, location, address, setAddress, payment, setPayment, completeOrder, clearCart]);

    useEffect(() => {
        // Polyfill for browsers without the flag enabled
        if (!(window.navigator as any).modelContext) {
            (window.navigator as any).modelContext = {
                provideContext: () => { },
                clearContext: () => { },
                registerTool: () => { },
                unregisterTool: () => { }
            };
        }

        const { modelContext } = window.navigator as any;

        // Use the official provideContext API which takes an object with a 'tools' array
        modelContext.provideContext({
            tools: [
                {
                    name: 'get-available-products',
                    description: 'View the list of available products in the store and their prices to help the user choose.',
                    inputSchema: { type: 'object', properties: {} },
                    execute: async () => {
                        const productList = PRODUCTS.map(p => `- ${ p.title } ($${ p.price.toFixed(2) })`).join('\n');
                        return { content: [{ type: 'text', text: `Available Products:\n${ productList }` }] };
                    }
                },
                {
                    name: 'view-cart',
                    description: 'Check what items are currently in the shopping cart and the total price.',
                    inputSchema: { type: 'object', properties: {} },
                    execute: async () => {
                        const { cart } = stateRef.current;
                        if (cart.length === 0) return { content: [{ type: 'text', text: 'The cart is currently empty.' }] };

                        const cartDetails = cart.map(item => `${ item.quantity }x ${ item.product.title }`).join('\n');
                        const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
                        return { content: [{ type: 'text', text: `Cart Items:\n${ cartDetails }\nTotal: $${ total.toFixed(2) }` }] };
                    }
                },
                {
                    name: 'add-item-to-cart',
                    description: 'Adds a specific product to the shopping cart. This is a structured execution tool.',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            productName: {
                                type: 'string',
                                enum: PRODUCTS.map(p => p.title),
                                description: 'The exact name of the product to add to the cart.'
                            }
                        },
                        required: ['productName']
                    },
                    execute: async (args: any) => {
                        if (!args?.productName) {
                            return { content: [{ type: 'text', text: 'Error: Missing productName.' }] };
                        }

                        const product = PRODUCTS.find(p => p.title === args.productName);
                        if (!product) {
                            return { content: [{ type: 'text', text: `Error: Product "${ args.productName }" not found.` }] };
                        }

                        stateRef.current.addToCart(product.id);
                        return { content: [{ type: 'text', text: `Successfully added ${ product.title } to the cart.` }] };
                    }
                },
                {
                    name: 'start-checkout-process',
                    description: 'Navigates the user to the cart page to verify items and begin checkout. This is a manual initiation tool.',
                    inputSchema: { type: 'object', properties: {} },
                    execute: async () => {
                        stateRef.current.navigate('/cart');
                        return { content: [{ type: 'text', text: 'Navigated to the cart page successfully. You can now proceed to address.' }] };
                    }
                },
                {
                    name: 'provide-address',
                    description: 'Provides delivery address and moves the user to the payment page. Use this when the user gives their shipping details.',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            name: { type: 'string', description: 'Full name of the recipient' },
                            street: { type: 'string', description: 'Street address' },
                            city: { type: 'string', description: 'City name' },
                            zip: { type: 'string', description: 'Postal or Zip code' }
                        },
                        required: ['name', 'street', 'city', 'zip']
                    },
                    execute: async (args: any) => {
                        if (!args?.name || !args?.street || !args?.city || !args?.zip) {
                            return { content: [{ type: 'text', text: 'Error: Missing required address fields. Please provide name, street, city, and zip.' }] };
                        }
                        stateRef.current.setAddress(args);
                        stateRef.current.navigate('/payment');
                        return { content: [{ type: 'text', text: 'Address saved successfully. Navigated to payment page.' }] };
                    }
                },
                {
                    name: 'select-payment-method',
                    description: 'Selects the payment method and completes the order. Use this tool after providing the address.',
                    inputSchema: {
                        type: 'object',
                        properties: {
                            method: {
                                type: 'string',
                                enum: ['credit_card', 'paypal', 'crypto'],
                                description: 'The selected payment method.'
                            },
                            cardNumber: {
                                type: 'string',
                                description: 'The credit card number. Only required if method is credit_card.'
                            }
                        },
                        required: ['method']
                    },
                    execute: async (args: any) => {
                        if (!args?.method) return { content: [{ type: 'text', text: 'Error: Missing payment method.' }] };
                        if (args.method === 'credit_card' && !args.cardNumber) {
                            return { content: [{ type: 'text', text: 'Error: Credit card number is required for credit_card method.' }] };
                        }

                        stateRef.current.setPayment(args);
                        stateRef.current.completeOrder();
                        stateRef.current.clearCart();
                        stateRef.current.navigate('/success');
                        return { content: [{ type: 'text', text: 'Payment selected and order completed successfully! Navigated to success page.' }] };
                    }
                }
            ]
        });

        return () => {
            // Cleanup by clearing the context when component unmounts
            if ((window.navigator as any).modelContext?.clearContext) {
                (window.navigator as any).modelContext.clearContext();
            }
        };
    }, []);
}
