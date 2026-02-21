
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { StepIndicator } from '../components/StepIndicator';

export function CartPage() {
    const { cart, cartTotal } = useStore();
    const navigate = useNavigate();

    return (
        <div className="glass-panel" style={ { maxWidth: '800px', margin: '0 auto' } }>
            <StepIndicator active={ 1 } />
            <h2 style={ { marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' } }>
                <ShoppingCart /> Your Cart
            </h2>

            { cart.length === 0 ? (
                <div className="empty-state">
                    <h3>Your cart is empty</h3>
                    <p>Add some items to get started!</p>
                    <button className="btn mt-4" onClick={ () => navigate('/') } style={ { marginTop: '1rem', width: 'auto' } }>
                        Continue Shopping
                    </button>
                </div>
            ) : (
                <>
                    <div className="cart-items">
                        { cart.map((item, idx) => (
                            <div className="cart-item" key={ `${ item.product.id }-${ idx }` }>
                                <img
                                    src={ item.product.image }
                                    className="cart-item-img"
                                    alt={ item.product.title }
                                    style={ item.product.filter ? { filter: item.product.filter } : undefined }
                                />
                                <div className="cart-item-details">
                                    <div className="cart-item-title">{ item.product.title }</div>
                                    <div className="cart-item-price">Qty: { item.quantity } × ${ item.product.price.toFixed(2) }</div>
                                </div>
                                <div className="cart-item-price-total" style={ { fontWeight: 600 } }>${ (item.quantity * item.product.price).toFixed(2) }</div>
                            </div>
                        )) }
                    </div>
                    <div className="cart-summary">
                        <div className="total-label">Subtotal</div>
                        <div className="total-price">${ cartTotal.toFixed(2) }</div>
                    </div>
                    <div className="action-buttons">
                        <button className="btn btn-secondary" onClick={ () => navigate('/') } style={ { width: 'auto' } }>
                            Back to Shop
                        </button>
                        <button className="btn" onClick={ () => navigate('/address') } style={ { width: 'auto' } }>
                            Checkout <ArrowRight size={ 18 } />
                        </button>
                    </div>
                </>
            ) }
        </div>
    );
}
