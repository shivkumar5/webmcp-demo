
import { Header } from './Header';
import { useWebMCP } from '../hooks/useWebMCP';

export function Layout({ children }: { children: React.ReactNode }) {
    // Initialize the WebMCP hook here so it's inside router and store context
    useWebMCP();

    return (
        <div className="app-container">
            <Header />
            <main className="main-content">
                { children }
            </main>
        </div>
    );
}
