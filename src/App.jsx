import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import FloatingQuoteButton from './components/common/FloatingQuoteButton';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Industries from './pages/Industries';
import Contact from './pages/Contact';

function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-20 bg-[#101C2C]">
      <div
        className="text-7xl font-black text-amber-500 font-mono"
        style={{ animation: "fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both" }}
      >
        404
      </div>
      <h1
        className="text-2xl sm:text-3xl font-black text-white mt-3 font-sans"
        style={{ animation: "fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s both" }}
      >
        Page Not Found
      </h1>
      <p
        className="text-slate-400 mt-4 text-sm max-w-md leading-relaxed"
        style={{ animation: "fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.2s both" }}
      >
        The requested URL was not found on the G.B SOLUTIONS PEB corporate portal. Please check the address or return to the homepage.
      </p>
      <div
        className="mt-8 flex items-center gap-4"
        style={{ animation: "fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.3s both" }}
      >
        <Link
          to="/"
          className="px-6 py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-all duration-200 hover:shadow-lg hover:shadow-orange-900/40"
        >
          Return to Homepage
        </Link>
        <Link
          to="/services"
          className="px-6 py-3.5 bg-white/8 hover:bg-white/14 text-white border border-slate-700/50 font-bold text-xs uppercase tracking-wider rounded-sm transition-colors"
        >
          View Services
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col text-[#17191C] font-sans selection:bg-[#D97706] selection:text-white" style={{ fontFamily: "'DM Sans', system-ui, sans-serif", background: "#DCEAF5" }}>
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <FloatingQuoteButton />
      </div>
    </Router>
  );
}
