
import { CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function SuccessPage() {
    const navigate = useNavigate();

    return (
        <div className="glass-panel" style={ { maxWidth: '600px', margin: '4rem auto', textAlign: 'center' } }>
            <CheckCircle size={ 64 } color="hsl(var(--primary))" style={ { margin: '0 auto 1.5rem' } } />
            <h2>Order Confirmed!</h2>
            <p style={ { color: 'hsl(var(--text-muted))', marginTop: '1rem', marginBottom: '2rem' } }>
                Your items will be shipped securely using AI drones shortly.
            </p>

            <button className="btn" onClick={ () => navigate('/') } style={ { width: 'auto', margin: '0 auto' } }>
                Continue Shopping
            </button>
        </div>
    );
}
