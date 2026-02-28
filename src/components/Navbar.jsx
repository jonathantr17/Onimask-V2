import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, Shirt, BookOpen, ArrowRight, ShoppingCart, Instagram } from "lucide-react";
import { useCart } from "../context/CartContext";
import logo from "../assets/logos/logo.webp";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Inicio", to: "/", icon: <Home size={18} /> },
    { name: "Colección", to: "/coleccion", icon: <Shirt size={18} /> },
    { name: "Contacto", to: "/contacto", icon: <BookOpen size={18} /> },
  ];

  const { cart, setIsOpen } = useCart();

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 px-4 md:px-12 flex items-center bg-black
      ${scrolled
          ? "h-14 border-b border-white/10 shadow-2xl"
          : "h-20 border-b border-white/5"}`}
    >
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center relative">

        {/* 1. LADO IZQUIERDO: LOGO */}
        <Link to="/" className="flex items-center gap-2 md:gap-3 group z-10 shrink-0">
          <img
            src={logo}
            alt="Logo Onimask"
            className={`object-contain transition-all duration-300 ${scrolled ? "w-8 h-8 md:w-10 md:h-10" : "w-10 h-10 md:w-14 md:h-14"}`}
          />
          <div className="flex flex-col justify-center -space-y-1 md:-space-y-1.5">
            <span className="text-lg md:text-2xl font-black tracking-tighter text-white uppercase italic group-hover:text-red-600 transition-colors">
              Japan
            </span>
            <span className="text-[7px] md:text-[10px] text-gray-500 tracking-[0.25em] font-bold uppercase">
              streetwear
            </span>
          </div>
        </Link>

        {/* 2. CENTRO: LINKS */}
        <ul className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1">
          {links.map((link, idx) => {
            const isActive = location.pathname === link.to;
            return (
              <li key={idx} className="relative group">
                <Link
                  to={link.to}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 text-sm font-black italic uppercase tracking-tighter transition-all
                    ${isActive ? "text-red-600" : "text-white hover:text-red-600"}`}
                >
                  {link.icon}
                  {link.name}
                  <span className={`absolute -bottom-1 left-4 right-4 h-[2px] rounded-none origin-left transition-transform duration-300
                      ${isActive ? "scale-x-100 bg-red-600" : "scale-x-0 group-hover:scale-x-100 bg-red-600"}`} />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* 3. LADO DERECHO: ICONOS + ENLACE INSTAGRAM */}
        <div className="flex items-center gap-3 md:gap-6 z-10">
          <div className="hidden md:flex items-center gap-5 border-r border-white/10 pr-6">
            <motion.a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, color: "#ef4444" }}
              className="text-white/80 transition-colors"
            >
              <Instagram size={20} />
            </motion.a>
            <motion.button
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.1, color: "#ef4444" }}
              className="text-white/80 relative transition-colors"
            >
              <ShoppingCart size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </motion.button>
          </div>

          {!menuOpen && (
            <button onClick={() => setMenuOpen(true)} className="md:hidden text-white p-2">
              <Menu size={28} />
            </button>
          )}
        </div>
      </div>

      {/* MENÚ MÓVIL */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/98 md:hidden z-[110]"
            />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[85%] bg-black border-l border-white/10 p-8 md:hidden flex flex-col z-[120]"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="text-red-600 font-black italic text-xl tracking-tighter">ONIMASK</span>
                <button onClick={() => setMenuOpen(false)} className="text-white p-2 bg-white/5 rounded-full">
                  <X size={24} />
                </button>
              </div>

              <ul className="flex flex-col gap-2">
                {links.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between py-5 px-4 rounded-none text-white font-black uppercase italic active:bg-red-600/20"
                    >
                      <div className="flex items-center gap-4">{link.icon} {link.name}</div>
                      <ArrowRight size={20} />
                    </Link>
                  </li>
                ))}
                {/* Instagram en el menú móvil */}
                <li className="mt-4 border-t border-white/10 pt-4">
                  <a
                    href="https://www.instagram.com/onimask_ec/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 py-5 px-4 text-gray-400 font-black uppercase italic active:text-red-600"
                  >
                    <Instagram size={20} /> Seguinos
                  </a>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}