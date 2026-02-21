import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, CheckCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { StepIndicator } from '../components/StepIndicator';

export function PaymentPage() {
    const { payment, setPayment, cart, completeOrder, clearCart } = useStore();
    const navigate = useNavigate();
    const [method, setMethod] = useState(payment?.method || 'credit_card');

    useEffect(() => {
        if (cart.length === 0) {
            navigate('/cart', { replace: true });
        }
    }, [cart.length, navigate]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setPayment({
            method,
            cardNumber: method === 'credit_card' ? (fd.get('cardNumber') as string) : undefined,
        });
        completeOrder();
        clearCart();
        navigate('/success');
    };

    return (
        <div className="glass-panel" style={ { maxWidth: '600px', margin: '0 auto' } }>
            <StepIndicator active={ 3 } />
            <h2 style={ { marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' } }>
                <CreditCard /> Payment Method
            </h2>
            <form onSubmit={ handleSubmit }>
                <div className="form-group">
                    <label className="form-label" htmlFor="payment-method">Select Method</label>
                    <select
                        value={ method }
                        onChange={ (e) => setMethod(e.target.value) }
                        className="form-input"
                        id="payment-method"
                        name="method"
                    >
                        <option value="credit_card">Credit Card</option>
                        <option value="paypal">PayPal</option>
                        <option value="crypto">Crypto</option>
                    </select>
                </div>

                { method === 'credit_card' && (
                    <div className="form-group">
                        <label className="form-label" htmlFor="payment-card">Card Number</label>
                        <input
                            name="cardNumber"
                            id="payment-card"
                            className="form-input"
                            placeholder="0000 0000 0000 0000"
                            required
                            defaultValue={ payment?.cardNumber || '' }
                            pattern="[0-9\s]+"
                            title="Please enter valid card number digits"
                        />
                    </div>
                ) }

                <div className="action-buttons">
                    <button type="button" className="btn btn-secondary" onClick={ () => navigate('/address') } style={ { width: 'auto' } }>
                        Back
                    </button>
                    <button type="submit" className="btn" style={ { width: 'auto' } }>
                        Complete Order <CheckCircle size={ 18 } />
                    </button>
                </div>
            </form>
        </div>
    );
}
