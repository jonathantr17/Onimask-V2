import { FaInstagram, FaTiktok, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { MapPin, Phone } from "lucide-react";
import logoOnimask from "../assets/logos/logo-onimask.png";

export default function Footer() {
  return (
    <footer className="relative bg-black text-white py-16 overflow-hidden">
      {/* FONDOS OSCURECIDOS: Bajamos opacidad del gris y el rojo */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900/40 to-black pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.015)_0%,_transparent_70%)] pointer-events-none"></div>
      
      {/* Texto Gigante Decorativo de Fondo - Aún más sutil */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-10">
        <h2 className="text-[15vw] font-black text-white/[0.02] leading-none uppercase italic tracking-tighter">
          STREETWEAR
        </h2>
      </div>

      {/* Sombreado superior para transición */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black to-transparent pointer-events-none z-10"></div>

      <div className="relative z-20 container mx-auto px-6 flex flex-col md:flex-row justify-between md:items-start gap-12">

        {/* Sección 1: Logo + descripción */}
        <div className="flex flex-col items-start text-left max-w-xs">
          <h2 className="text-3xl font-black mb-4 text-white italic tracking-tighter">
            Onimask <span className="text-red-600">Ec</span>
          </h2>
          <img
            src={logoOnimask}
            alt="Onimask Logo"
            className="mb-6 w-24 md:w-28 opacity-90 drop-shadow-[0_0_8px_rgba(255,0,0,0.1)]"
          />
          <p className="text-gray-500 text-sm md:text-base font-medium leading-relaxed italic">
            Moda inspirada en la cultura japonesa, combinando elegancia y 
            fuerza en cada prenda.
          </p>
        </div>

        {/* Sección 2: Ubicación */}
        <div className="flex flex-col items-start text-left gap-4">
          <h3 className="text-xl font-black text-red-600 italic tracking-tighter">Ubicación</h3>
          <div className="space-y-3">
            <p className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors duration-300 font-bold italic">
              <MapPin size={18} className="text-red-700 shrink-0" /> Quito Norte: 6 de Diciembre y Gaspar de Villaroel
            </p>
            <p className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors duration-300 font-bold italic">
              <MapPin size={18} className="text-red-700 shrink-0" /> Sur: Centro Comercial Atahualpa
            </p>
            <p className="flex items-center gap-3 text-gray-500 hover:text-white transition-colors duration-300 font-bold italic">
              <Phone size={18} className="text-red-700 shrink-0" /> 0996635477‬
            </p>
          </div>
        </div>

        {/* Sección 3: Redes Sociales */}
        <div className="flex flex-col items-start gap-4">
          <h3 className="text-xl font-black text-red-600 italic tracking-tighter">Síguenos</h3>
          <div className="flex gap-6 text-3xl">
            <a
              href="https://www.instagram.com/onimask_ec/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-red-600 hover:-translate-y-1 transition-all duration-300"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.tiktok.com/@onimask_ec"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-red-600 hover:-translate-y-1 transition-all duration-300"
            >
              <FaTiktok />
            </a>
            <a
              href="https://www.facebook.com/onimaskEC"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-red-600 hover:-translate-y-1 transition-all duration-300"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://wa.me/593996635477"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-red-600 hover:-translate-y-1 transition-all duration-300"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT CENTRADO */}
      <div className="relative z-20 border-t border-white/5 mt-16 pt-8 text-center">
        <p className="text-gray-600 text-xs md:text-sm font-bold uppercase italic tracking-[0.2em]">
          © {new Date().getFullYear()} Onimask. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}