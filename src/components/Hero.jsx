import logoOnimask from "../assets/logos/logo-onimask.png";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative bg-black min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      
      {/* 1. DECORACIÓN DE FONDO (Texto Gigante "ONIMASK") */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <h2 className="text-[25vw] font-black text-white/[0.02] leading-none uppercase italic tracking-tighter">
          ONIMASK
        </h2>
      </div>

      {/* 2. GRADIENTES Y LUCES */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_rgba(220,38,38,0.1)_0%,_transparent_50%)]"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black via-transparent to-black"></div>

      <div className="container mx-auto flex flex-col md:flex-row items-center relative z-10 gap-12">
        
        {/* TEXTO Y BOTONES */}
        <motion.div
          className="flex-1 text-center md:text-left flex flex-col items-center md:items-start"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge Superior */}
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-red-600 font-bold uppercase tracking-[0.4em] text-xs mb-4 border-l-2 border-red-600 pl-3"
          >
            Ecuador Premium Streetwear
          </motion.span>

          <h1 
            className="text-5xl md:text-8xl font-black text-white leading-none mb-6 uppercase italic"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            ESTILO <br /> 
            <span className="text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">SIN LÍMITES</span>
          </h1>

          <p className="text-gray-400 text-sm md:text-lg max-w-lg leading-relaxed mb-10 font-medium">
            Fusión letal entre la <span className="text-white">tradición japonesa</span> y el asfalto de Ecuador. Diseños en negro y rojo para quienes no piden permiso al caminar.
          </p>

          {/* BOTONES MEJORADOS */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <Link
              to="/coleccion"
              className="group relative overflow-hidden bg-red-600 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm transition-all hover:bg-red-700 shadow-[0_10px_20px_rgba(220,38,38,0.3)] text-center"
            >
              <span className="relative z-10">Explorar Colección</span>
              <motion.div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            </Link>

            <button
              onClick={() => document.getElementById("sobre")?.scrollIntoView({ behavior: "smooth" })}
              className="px-10 py-4 rounded-full border border-white/20 text-white font-black uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all"
            >
              Nuestra Historia
            </button>
          </div>
        </motion.div>

        {/* LOGO CON EFECTO DE PROFUNDIDAD */}
        <motion.div
          className="flex-1 hidden md:flex justify-center relative"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Círculo de luz detrás del logo */}
          <div className="absolute inset-0 bg-red-600/20 blur-[120px] rounded-full animate-pulse"></div>
          
          <motion.img
            src={logoOnimask}
            alt="Onimask Logo"
            className="max-w-md lg:max-w-lg z-10 relative pointer-events-none drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]"
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>

      {/* ELEMENTO DECORATIVO INFERIOR */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-20"></div>
    </section>
  );
}