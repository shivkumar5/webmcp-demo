import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { StepIndicator } from '../components/StepIndicator';

export function AddressPage() {
    const { address, setAddress, cart } = useStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (cart.length === 0) {
            navigate('/cart', { replace: true });
        }
    }, [cart.length, navigate]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setAddress({
            name: fd.get('name') as string,
            street: fd.get('street') as string,
            city: fd.get('city') as string,
            zip: fd.get('zip') as string,
        });
        navigate('/payment');
    };

    return (
        <div className="glass-panel" style={ { maxWidth: '600px', margin: '0 auto' } }>
            <StepIndicator active={ 2 } />
            <h2 style={ { marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' } }>
                <MapPin /> Delivery Address
            </h2>
            <form onSubmit={ handleSubmit }>
                <div className="form-group">
                    <label className="form-label" htmlFor="address-name">Full Name</label>
                    <input
                        name="name"
                        id="address-name"
                        className="form-input"
                        required
                        placeholder="John Doe"
                        defaultValue={ address?.name || '' }
                    />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="address-street">Street Address</label>
                    <input
                        name="street"
                        id="address-street"
                        className="form-input"
                        required
                        placeholder="123 AI Boulevard"
                        defaultValue={ address?.street || '' }
                    />
                </div>
                <div className="form-grid">
                    <div className="form-group">
                        <label className="form-label" htmlFor="address-city">City</label>
                        <input
                            name="city"
                            id="address-city"
                            className="form-input"
                            required
                            placeholder="San Francisco"
                            defaultValue={ address?.city || '' }
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label" htmlFor="address-zip">Zip Code</label>
                        <input
                            name="zip"
                            id="address-zip"
                            className="form-input"
                            required
                            placeholder="94105"
                            defaultValue={ address?.zip || '' }
                        />
                    </div>
                </div>
                <div className="action-buttons">
                    <button type="button" className="btn btn-secondary" onClick={ () => navigate('/cart') } style={ { width: 'auto' } }>
                        Back
                    </button>
                    <button type="submit" className="btn" style={ { width: 'auto' } }>
                        Continue to Payment <ArrowRight size={ 18 } />
                    </button>
                </div>
            </form>
        </div>
    );
}
