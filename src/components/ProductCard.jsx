import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductCard({ image, name, price, description }) {
  const { addToCart } = useCart();
  const [showQuickView, setShowQuickView] = useState(false);

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-gray-900 rounded-lg overflow-hidden relative cursor-pointer shadow-md"
      onMouseEnter={() => setShowQuickView(true)}
      onMouseLeave={() => setShowQuickView(false)}
    >
      <img src={image} alt={name} className="w-full h-64 object-cover" />
      {showQuickView && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center text-white p-4 transition-opacity"
        >
          <p className="mb-4 text-center">{description}</p>
          <button
            onClick={() => addToCart({ name, price })}
            className="bg-red-600 px-5 py-2 rounded hover:bg-red-700 transition"
          >
            Agregar al carrito
          </button>
        </motion.div>
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white">{name}</h3>
        <p className="text-red-600 font-bold mt-2">${price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
}