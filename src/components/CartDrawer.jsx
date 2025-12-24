// src/components/CartDrawer.jsx
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { cart, removeFromCart, isOpen, setIsOpen } = useCart();

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: isOpen ? 0 : "100%" }}
      transition={{ type: "spring", stiffness: 200 }}
      className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg z-50 p-4 overflow-y-auto"
    >
      <div className="flex justify-between items-center border-b pb-2 mb-4">
        <h2 className="text-xl font-bold">Carrito</h2>
        <button onClick={() => setIsOpen(false)}>✖</button>
      </div>
      {cart.length === 0 ? (
        <p className="text-gray-500">Tu carrito está vacío</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="flex justify-between items-center mb-3 border-b pb-2">
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-pink-500 font-bold">${item.price}</p>
            </div>
            <button
              onClick={() => removeFromCart(index)}
              className="text-red-500 hover:underline"
            >
              Eliminar
            </button>
          </div>
        ))
      )}
    </motion.div>
  );
}