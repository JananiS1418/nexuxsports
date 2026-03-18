import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useShop } from './context/ShopContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Customizer from './pages/Customizer';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Support from './pages/Support';
import Collections from './pages/Collections';

function ProtectedRoute({ children }) {
  const { isLoggedIn } = useShop();
  const location = useLocation();

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/collections" element={<PageTransition><Collections /></PageTransition>} />
        <Route path="/support" element={<PageTransition><Support /></PageTransition>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
        <Route path="/checkout" element={<PageTransition><Checkout /></PageTransition>} />
        <Route
          path="/customize/:id"
          element={
            <ProtectedRoute>
              <PageTransition><Customizer /></PageTransition>
            </ProtectedRoute>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500/30 font-sans antialiased">
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;