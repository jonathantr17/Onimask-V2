import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, X, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductGrid() {
  const [allProducts, setAllProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "productos"));
        const productos = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.nombre || data.name || "Producto",
            price: data.precio || data.price || 0,
            description: data.descripcion || data.description || "",
            image: data.imagenUrl || data.image || "",
            destacado: data.destacado === true || data.destacado === "true",
          };
        });
        const destacados = productos.filter((p) => p.destacado);
        setAllProducts(destacados.length > 0 ? destacados : productos);
      } catch (error) {
        console.error("Error en Firebase:", error);
      }
    };
    fetchProducts();
  }, []);

  // FUNCIÓN LIMPIA: Sin caracteres especiales para evitar errores de codificación
  const handleWhatsAppBuy = (product) => {
    const telefono = "593996635477";
    const mensaje = encodeURIComponent(
      `Hola Onimask. Me interesa comprar este producto: ` +
      `${product.name} - Precio: $${product.price}. ` +
      `Tienen stock disponible?`
    );
    window.open(`https://wa.me/${telefono}?text=${mensaje}`, "_blank");
  };

  return (
    <section className="relative py-16 bg-black overflow-hidden min-h-[600px]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,0,0,0.05)_0%,_transparent_70%)]" />
      </div>

      <div className="relative container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-5xl font-black mb-12 text-white uppercase italic tracking-tighter"
        >
          Productos destacados
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {allProducts.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProduct(p)}
              className="relative aspect-square group bg-zinc-950 rounded-2xl overflow-hidden border border-white/5 shadow-xl cursor-pointer"
            >
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center backdrop-blur-sm z-20">
                <span className="bg-red-600 text-white text-[10px] md:text-xs py-2 px-6 rounded-full font-black uppercase italic tracking-widest">Ver detalle</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-t from-black via-black/90 to-transparent z-10">
                <h3 className="text-white text-xs md:text-sm font-black uppercase italic tracking-tighter truncate">{p.name}</h3>
                <p className="text-red-500 font-black text-sm md:text-base italic">${p.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            // z-[150] asegura que esté por encima del Navbar (z-100)
            className="fixed inset-0 bg-black/95 backdrop-blur-md flex justify-center items-center z-[150] p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-950 border border-white/10 rounded-3xl max-w-4xl w-full flex flex-col md:flex-row overflow-hidden relative shadow-2xl h-auto md:max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-5 right-5 z-30 bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center border border-white/10 transition-colors hover:bg-red-600"
              >
                <X size={24} />
              </button>

              <div className="md:w-1/2 h-64 md:h-full">
                <img
                  src={selectedProduct.image}
                  className="w-full h-full object-cover"
                  alt={selectedProduct.name}
                  loading="lazy"
                />
              </div>

              <div className="md:w-1/2 p-6 md:p-10 flex flex-col text-white">
                <h3 className="text-2xl md:text-4xl font-black uppercase italic tracking-tighter mb-4">{selectedProduct.name}</h3>
                <div className="flex-grow overflow-y-auto mb-6 pr-2 custom-scrollbar">
                  <p className="text-gray-400 text-sm md:text-base italic leading-relaxed">
                    {selectedProduct.description}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-8 border-t border-white/10 pt-8 mt-auto">
                  <button
                    onClick={() => addToCart(selectedProduct)}
                    className="flex-1 bg-white text-black py-4 px-2 rounded-2xl font-black uppercase italic text-[11px] md:text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 hover:bg-gray-200"
                  >
                    <Plus size={16} /> Carrito
                  </button>
                  <button
                    onClick={() => handleWhatsAppBuy(selectedProduct)}
                    className="flex-1 bg-red-600 text-white py-4 px-2 rounded-2xl font-black uppercase italic text-[11px] md:text-sm flex items-center justify-center gap-2 transition-transform active:scale-95"
                  >
                    <ShoppingCart size={16} /> WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}