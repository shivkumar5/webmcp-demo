import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Header() {
    const navigate = useNavigate();
    const { cartItemCount, cartTotal, showToast, hideToast } = useStore();

    useEffect(() => {
        if (showToast) {
            const timer = setTimeout(() => {
                hideToast();
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [showToast, hideToast]);

    return (
        <>
            <header>
                <div className="logo cursor-pointer" onClick={ () => navigate('/') } role="button" tabIndex={ 0 } onKeyDown={ (e) => e.key === 'Enter' && navigate('/') }>
                    WebMCP Store
                </div>
                <div className="nav-links">
                    <button
                        className="nav-item btn-secondary btn"
                        onClick={ () => navigate('/cart') }
                        style={ { width: 'auto' } }
                        aria-label="View Cart"
                    >
                        <ShoppingCart size={ 20 } />
                        { cartItemCount > 0 && <span className="badge">{ cartItemCount }</span> }
                    </button>
                </div>
            </header>

            { showToast && (
                <div
                    className="toast-panel"
                    role="status"
                    aria-live="polite"
                >
                    <Package /> Added! { cartItemCount } items (${ cartTotal.toFixed(2) })
                </div>
            ) }
        </>
    );
}
