import { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Layout } from './components/Layout';
import { ListingsPage } from './pages/ListingsPage';
import { CartPage } from './pages/CartPage';
import { AddressPage } from './pages/AddressPage';
import { PaymentPage } from './pages/PaymentPage';
import { SuccessPage } from './pages/SuccessPage';

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <Layout>
          <Suspense fallback={ <div className="empty-state">Loading...</div> }>
            <Routes>
              <Route path="/" element={ <ListingsPage /> } />
              <Route path="/cart" element={ <CartPage /> } />
              <Route path="/address" element={ <AddressPage /> } />
              <Route path="/payment" element={ <PaymentPage /> } />
              <Route path="/success" element={ <SuccessPage /> } />
              <Route path="*" element={
                <div className="empty-state">
                  <h2>404 - Page Not Found</h2>
                </div>
              } />
            </Routes>
          </Suspense>
        </Layout>
      </StoreProvider>
    </BrowserRouter>
  );
}
