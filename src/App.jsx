import { useEffect } from "react";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Coleccion from "./pages/Coleccion";
import Contacto from "./pages/Contacto";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import Login from "./pages/Login";
import Panel from "./pages/Panel";
import Checkout from "./pages/Checkout";
import ProtectedRoute from "./components/ProtectedRoute";
import { Routes, Route, useLocation } from "react-router-dom";

// COMPONENTE DE SCROLL REFORZADO
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Intenta resetear el scroll en todos los niveles posibles
    window.scrollTo(0, 0);
    document.body.scrollTo(0, 0);
    document.documentElement.scrollTo(0, 0);

    // Si Vite tiene el scroll atrapado en #root, esto lo libera:
    const rootElement = document.getElementById('root');
    if (rootElement) {
      rootElement.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}

export default function App() {
  const location = useLocation();
  const ocultarLayout = location.pathname === "/panel" || location.pathname === "/login" || location.pathname === "/checkout";

  return (
    <CartProvider>
      <ScrollToTop />
      {!ocultarLayout && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coleccion" element={<Coleccion />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/panel" element={<ProtectedRoute><Panel /></ProtectedRoute>} />
      </Routes>
      {!ocultarLayout && <Footer />}
      <CartDrawer />
    </CartProvider>
  );
}