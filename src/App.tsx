import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './components/WalletProvider';
import { ErrorBoundary } from './components/ErrorBoundary';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import CrossBorderPayment from './pages/CrossBorderPayment';
import MicroLending from './pages/MicroLending';
import StablecoinWallet from './pages/StablecoinWallet';
import YieldTools from './pages/YieldTools';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <WalletProvider>
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/payments" element={<CrossBorderPayment />} />
            <Route path="/lending" element={<MicroLending />} />
            <Route path="/wallet" element={<StablecoinWallet />} />
            <Route path="/yield" element={<YieldTools />} />
          </Routes>
        </Router>
      </WalletProvider>
    </ErrorBoundary>
  );
}

export default App;
