import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CartDrawer() {
  const { cart, removeFromCart, isOpen, setIsOpen } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + (item.price || item.precio || 0), 0);

  const handleCheckout = () => {
    setIsOpen(false);
    navigate("/checkout");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-full md:w-[450px] h-full bg-zinc-950 border-l border-white/10 z-[160] shadow-2xl flex flex-col"
          >
            {/* Cabecera */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-red-600" size={24} />
                <h2 className="text-xl font-black uppercase italic tracking-tighter text-white">Tu Carrito</h2>
                <span className="bg-white/10 text-gray-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {cart.length}
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
              >
                <X size={24} />
              </button>
            </div>

            {/* Lista de productos */}
            <div className="flex-grow overflow-y-auto p-6 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <ShoppingBag size={64} className="mb-4" />
                  <p className="font-black uppercase italic tracking-widest text-sm">El carrito está vacío</p>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {cart.map((item, index) => (
                    <motion.div
                      key={index}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-4 group"
                    >
                      <div className="w-20 h-24 bg-zinc-900 rounded-xl overflow-hidden border border-white/5 shrink-0">
                        <img
                          src={item.image || item.imagenUrl}
                          alt={item.name || item.nombre}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-grow flex flex-col justify-center">
                        <h3 className="text-white font-black uppercase italic text-sm tracking-tighter mb-1 leading-tight">
                          {item.name || item.nombre}
                        </h3>
                        <p className="text-red-500 font-black italic">${item.price || item.precio}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-gray-600 hover:text-red-600 transition-colors self-center p-2 opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer / Resumen */}
            {cart.length > 0 && (
              <div className="p-8 border-t border-white/5 bg-black/40 backdrop-blur-md">
                <div className="flex justify-between items-end mb-8">
                  <span className="text-gray-500 font-black uppercase italic text-xs tracking-widest">Subtotal Estimado</span>
                  <span className="text-4xl font-black text-white italic tracking-tighter">${total}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-5 rounded-2xl font-black uppercase italic tracking-widest flex items-center justify-center gap-3 transition-all active:scale-[0.98] shadow-xl shadow-red-900/20"
                >
                  Finalizar Compra <ArrowRight size={20} />
                </button>
                <p className="text-center text-[10px] text-gray-600 mt-4 uppercase font-bold tracking-widest">
                  Envío calculado en el siguiente paso
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}