
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

export function ListingsPage() {
    const { addToCart } = useStore();

    return (
        <div>
            <h1 style={ { marginBottom: '2rem' } }>Featured Products</h1>

            { PRODUCTS.length === 0 && (
                <div className="empty-state">No products available at the moment.</div>
            ) }

            <div className="product-grid">
                { PRODUCTS.map(product => (
                    <div className="product-card" key={ product.id }>
                        <img
                            src={ product.image }
                            alt={ product.title }
                            className="product-image"
                            style={ product.filter ? { filter: product.filter } : undefined }
                            loading="lazy"
                        />
                        <div className="product-info">
                            <div className="product-title">{ product.title }</div>
                            <div className="product-price">${ product.price.toFixed(2) }</div>
                            <button
                                className="btn"
                                onClick={ () => addToCart(product.id) }
                                id={ `add-to-cart-${ product.id }` }
                                aria-label={ `Add ${ product.title } to cart` }
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                )) }
            </div>
        </div>
    );
}
