import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import fondo from "../assets/unnamed.webp";

export default function NuestraHistoria() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      controls.start({ x: 0, opacity: 1, transition: { duration: 1, ease: "easeOut" } });
    } else {
      controls.start({ x: window.innerWidth < 768 ? -50 : -300, opacity: 0 });
    }
  }, [inView, controls]);

  return (
    <section
      id="sobre"
      className="relative py-12 px-6 text-white bg-black min-h-[90vh] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Contenedor animado de la imagen */}
      <motion.div
        ref={ref}
        className="absolute inset-0 z-0 flex items-center justify-center"
        animate={controls}
      >
        <img
          src={fondo}
          alt="Nuestra Historia"
          loading="lazy"
          className="max-w-full md:max-w-[110%] max-h-full rounded-2xl shadow-2xl"
        />
        <div className="absolute inset-0 bg-black/50 rounded-2xl"></div>
      </motion.div>

      {/* Texto animado desde abajo */}
      <motion.div
        className="relative text-center max-w-4xl z-20 px-4"
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
      >
        {/* TÍTULO AJUSTADO: Mismo tamaño, tipografía Onimask */}
        <h2 className="text-5xl md:text-6xl font-black mb-4 text-white uppercase italic tracking-tighter hover:text-red-600 transition-colors cursor-default drop-shadow-lg">
          Nuestra Historia
        </h2>

        <p className="text-red-500 font-bold italic mb-6 text-lg md:text-xl uppercase tracking-wide">
          “La tradición que inspira, el estilo que transforma.”
        </p>

        <p className="text-white leading-relaxed mb-4 text-base md:text-lg font-medium">
          En Japan, nuestra inspiración nace de la rica cultura japonesa, su simbolismo y estética minimalista. Fusionamos técnicas modernas de diseño con elementos tradicionales como el rojo vibrante y el negro profundo, colores que representan fuerza, pasión y misterio.
        </p>
        <p className="text-white leading-relaxed mb-4 text-base md:text-lg font-medium">
          Cada prenda es creada para quienes desean expresar su identidad auténtica y destacar en cualquier lugar, llevando consigo un pedazo de la cultura nipona. Creemos en la calidad, el detalle y la conexión profunda entre moda y significado.
        </p>
        <p className="text-white leading-relaxed mb-6 text-base md:text-lg font-medium">
          Nuestro compromiso es ofrecer productos que no solo vistan, sino que cuenten historias y despierten emociones. Japan es más que ropa, es una experiencia que une tradición y modernidad.
        </p>
      </motion.div>
    </section>
  );
}