import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import EMI from './pages/EMI';
import SIP from './pages/SIP';
import IncomeTax from './pages/IncomeTax';
import FD from './pages/FD';
import { ErrorBoundary } from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen bg-white font-primary">
          <Navigation />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/emi-calculator" element={<EMI />} />
            <Route path="/sip-calculator" element={<SIP />} />
            <Route path="/income-tax-calculator" element={<IncomeTax />} />
            <Route path="/fd-calculator" element={<FD />} />
          </Routes>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
