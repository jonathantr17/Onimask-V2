import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ropas from "../assets/ropas.webp";
import gorras from "../assets/gorras.webp";
import zapatos from "../assets/zapatos.webp";

const slides = [
  { id: 1, title: "Elige tu calzado", description: "Encuentra los mejores zapatos que combinan estilo y comodidad.", image: zapatos },
  { id: 2, title: "Ropa con estilo", description: "Prendas únicas inspiradas en la cultura japonesa para destacar.", image: ropas },
  { id: 3, title: "Accesorios exclusivos", description: "Completa tu look con nuestros accesorios especiales y modernos.", image: gorras },
];

export default function CarouselSection() {
  const [current, setCurrent] = useState(0);
  const slideCount = slides.length;
  const navigate = useNavigate();

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-black min-h-screen flex flex-col justify-center text-white overflow-hidden py-10">

      {/* TÍTULO SECCIÓN */}
      <motion.h1
        initial={{ x: -80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.05, color: "#ef4444" }}
        className="text-4xl md:text-5xl font-black mb-12 md:mb-16 text-center cursor-default uppercase italic tracking-tighter drop-shadow-lg inline-block w-full will-change-transform"
      >
        Lo mejor lo encuentras aquí
      </motion.h1>

      <div className="container mx-auto max-w-7xl px-6 md:px-12 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.5, ease: "linear" }}
            className="flex flex-col md:flex-row items-center gap-10 md:gap-16 will-change-[opacity,transform]"
          >
            {/* Texto */}
            <div className="flex-1 text-center md:text-left order-2 md:order-1">
              <h2 className="text-3xl md:text-6xl font-black mb-4 md:mb-6 text-red-600 drop-shadow-md uppercase italic tracking-tighter">
                {slides[current].title}
              </h2>
              <p className="text-gray-300 text-lg md:text-xl max-w-lg mb-8 leading-relaxed mx-auto md:mx-0 font-medium">
                {slides[current].description}
              </p>

              {/* BOTÓN AJUSTADO: Más pequeño como los demás */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-600 px-8 py-3 rounded-full text-sm md:text-base font-black uppercase italic tracking-widest shadow-[0_10px_20px_rgba(220,38,38,0.3)] hover:bg-red-700 transition-all"
                onClick={() => navigate("/coleccion")}
              >
                Ver más
              </motion.button>
            </div>

            {/* Imagen */}
            <div className="flex-1 flex justify-center order-1 md:order-2">
              <div className="w-full relative group">
                <div className="absolute inset-0 bg-red-600/10 blur-[60px] rounded-full pointer-events-none"></div>
                <img
                  src={slides[current].image}
                  alt={slides[current].title}
                  loading="lazy"
                  className="rounded-2xl shadow-2xl max-h-[300px] md:max-h-[550px] object-cover w-full transition-transform duration-500 group-hover:scale-[1.02] relative z-10"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Flechas */}
        <button
          onClick={prevSlide}
          className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-md p-4 rounded-full text-white hover:bg-red-600 transition-colors z-20 border border-white/10"
        >
          <ChevronLeft size={32} />
        </button>
        <button
          onClick={nextSlide}
          className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-md p-4 rounded-full text-white hover:bg-red-600 transition-colors z-20 border border-white/10"
        >
          <ChevronRight size={32} />
        </button>
      </div>

      {/* Indicadores */}
      <div className="flex justify-center mt-12 gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-300 rounded-full ${index === current ? "w-10 h-2 bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.8)]" : "w-2 h-2 bg-gray-600"
              }`}
          />
        ))}
      </div>
    </section>
  );
}