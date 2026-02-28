import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "../firebaseConfig";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { ChevronLeft, ChevronRight, ShoppingCart, Eye } from "lucide-react";

export default function OffersSlider() {
  const [offers, setOffers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offerSelected, setOfferSelected] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    const q = query(collection(db, "ofertas"), orderBy("creadoEn", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setOffers(data);
    });
    return () => unsubscribe();
  }, []);

  const resetInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(nextOffer, 8000);
  };

  useEffect(() => {
    resetInterval();
    return () => clearInterval(intervalRef.current);
  }, [offers]);

  const nextOffer = () => {
    setCurrentIndex(prev => (offers.length ? (prev + 1) % offers.length : 0));
    resetInterval();
  };

  const prevOffer = () => {
    setCurrentIndex(prev => (offers.length ? (prev - 1 + offers.length) % offers.length : 0));
    resetInterval();
  };

  return (
    <section className="relative w-full bg-black flex flex-col items-center py-20 overflow-hidden">

      {/* TÍTULO SECCIÓN CON TIPOGRAFÍA ONIMASK */}
      <motion.h1
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        whileHover={{ scale: 1.05, color: "#ef4444" }}
        className="text-4xl md:text-5xl font-black mb-12 text-center text-white cursor-default 
                   tracking-tighter uppercase italic drop-shadow-lg will-change-transform px-4"
      >
        Ofertas Irresistibles
      </motion.h1>

      <div className="relative w-full h-[500px] md:h-[70vh] flex items-center">
        {offers.length === 0 ? (
          <div className="flex justify-center items-center w-full h-full">
            <p className="text-gray-500 animate-pulse uppercase italic font-bold tracking-widest">Cargando exclusividades...</p>
          </div>
        ) : (
          <div className="relative w-full h-full flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={offers[currentIndex].id}
                className="absolute inset-0 w-full h-full"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
                <img
                  src={offers[currentIndex].imgUrl}
                  alt={offers[currentIndex].title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-20 max-w-4xl">
                  <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  >
                    <span className="text-red-600 font-black uppercase italic tracking-[0.3em] text-xs md:text-sm mb-4 block">
                      {offers[currentIndex].discount || "Oferta Especial"}
                    </span>

                    {/* NOMBRE DEL PRODUCTO CON TIPOGRAFÍA ONIMASK */}
                    <h2 className="text-4xl md:text-7xl font-black text-white leading-tight mb-6 uppercase italic tracking-tighter">
                      {offers[currentIndex].title}
                    </h2>

                    <div className="flex items-center gap-6 mb-8">
                      <span className="text-2xl md:text-4xl font-light text-gray-500 line-through">
                        ${(offers[currentIndex].price * 1.3).toFixed(0)}
                      </span>
                      <span className="text-3xl md:text-5xl font-black text-red-600 italic">
                        ${offers[currentIndex].price}
                      </span>
                    </div>

                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setOfferSelected(offers[currentIndex])}
                        className="flex items-center gap-2 bg-white/10 backdrop-blur-md text-white border border-white/20 py-3 md:py-4 px-6 md:px-8 rounded-full font-black uppercase italic text-xs md:text-sm hover:bg-white/20 transition"
                      >
                        <Eye size={18} /> DETALLES
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 bg-red-600 text-white py-3 md:py-4 px-6 md:px-8 rounded-full font-black uppercase italic text-xs md:text-sm shadow-[0_10px_30px_rgba(220,38,38,0.4)] hover:bg-red-500 transition"
                      >
                        <ShoppingCart size={18} /> COMPRAR
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-6 md:bottom-10 right-6 md:right-10 z-30 flex items-center gap-6">
              <div className="flex gap-3 md:gap-4">
                <button onClick={prevOffer} className="p-2 md:p-3 border border-white/20 rounded-full text-white hover:bg-white hover:text-black transition">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={nextOffer} className="p-2 md:p-3 border border-white/20 rounded-full text-white hover:bg-white hover:text-black transition">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal Ajustado */}
      <AnimatePresence>
        {offerSelected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-xl flex justify-center items-center z-[100] p-4"
            onClick={() => setOfferSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-900 border border-white/10 rounded-[2rem] max-w-5xl w-full flex flex-col md:flex-row overflow-hidden relative shadow-2xl md:h-[550px]"
            >
              <button onClick={() => setOfferSelected(null)} className="absolute top-6 right-6 z-50 text-white/50 hover:text-red-600 transition text-4xl">&times;</button>

              <div className="md:w-1/2 h-64 md:h-full">
                <img
                  src={offerSelected.imgUrl}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="md:w-1/2 p-8 md:p-12 flex flex-col text-white">
                <span className="text-red-500 font-black italic tracking-widest mb-2 text-sm uppercase">{offerSelected.discount}</span>
                <h3 className="text-3xl md:text-5xl font-black uppercase italic mb-6 tracking-tighter">{offerSelected.title}</h3>

                <div className="flex-grow overflow-y-auto pr-4 mb-8">
                  <p className="text-gray-400 leading-relaxed text-base md:text-lg">
                    {offerSelected.description || "Oferta exclusiva por tiempo limitado."}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <div>
                    <p className="text-gray-500 text-[10px] md:text-xs uppercase font-bold">Precio Especial</p>
                    <p className="text-3xl md:text-5xl font-black text-white italic">${offerSelected.price}</p>
                  </div>
                  <button className="bg-red-600 px-6 md:px-10 py-3 md:py-5 rounded-2xl font-black uppercase italic hover:bg-red-500 transition shadow-xl text-sm md:text-base">
                    Lo quiero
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