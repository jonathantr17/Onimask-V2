// src/pages/Contacto.jsx
import { FaInstagram, FaTiktok, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { MapPin, Phone, Mail } from "lucide-react";
import logoOnimask from "../assets/logos/logo-onimask.png";

export default function Contacto() {
  return (
    <section
      id="contacto"
      className="bg-black text-white pt-32 pb-20 px-6 relative overflow-hidden" 
    >
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Título: Mismo tamaño, Onimask Style, pero sin todo mayúsculas */}
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-center text-red-600 italic tracking-tighter drop-shadow-[0_0_15px_rgba(220,38,38,0.3)]">
          Contáctanos
        </h2>

        <div className="flex flex-col md:flex-row gap-10 md:gap-16">
          <div className="flex-1 space-y-12">
            
            {/* Logo y descripción */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-sm mx-auto md:mx-0">
              <h3 className="text-3xl font-black mb-4 text-white italic tracking-tighter">
                Onimask <span className="text-red-600">Ec</span>
              </h3>
              <img
                src={logoOnimask}
                alt="Onimask Logo"
                className="mb-6 w-32 md:w-40 drop-shadow-[0_0_10px_rgba(255,0,0,0.2)]"
              />
              <p className="text-gray-400 font-medium leading-relaxed">
                Moda inspirada en la cultura japonesa, combinando elegancia y
                fuerza en cada prenda.
              </p>
            </div>

            {/* Sucursales */}
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row items-center gap-6 group">
                <div className="w-full md:w-48 h-32 bg-zinc-900 rounded-xl overflow-hidden shadow-lg border border-white/5 group-hover:border-red-600 transition-colors">
                  <img
                    src="https://via.placeholder.com/192x128?text=Quito+Norte"
                    alt="Sucursal Quito Norte"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div>
                  <h4 className="text-xl font-black text-red-600 mb-2 italic tracking-tighter">
                    Sucursal Quito Norte
                  </h4>
                  <p className="text-gray-400 font-medium">
                    6 de Diciembre y Gaspar de Villaroel, Quito.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-6 group">
                <div className="w-full md:w-48 h-32 bg-zinc-900 rounded-xl overflow-hidden shadow-lg border border-white/5 group-hover:border-red-600 transition-colors">
                  <img
                    src="https://via.placeholder.com/192x128?text=Sur"
                    alt="Sucursal Sur"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div>
                  <h4 className="text-xl font-black text-red-600 mb-2 italic tracking-tighter">
                    Sucursal Sur
                  </h4>
                  <p className="text-gray-400 font-medium">
                    Centro Comercial Atahualpa, Quito.
                  </p>
                </div>
              </div>
            </div>

            {/* Contacto Directo */}
            <div className="space-y-4 pt-4 border-t border-white/5 text-center md:text-left">
              <p className="flex items-center justify-center md:justify-start gap-3 text-gray-400 hover:text-white transition-all font-bold italic">
                <Phone size={20} className="text-red-600" />
                <span>0996635477‬</span>
              </p>
              <p className="flex items-center justify-center md:justify-start gap-3 text-gray-400 hover:text-white transition-all font-bold italic">
                <Mail size={20} className="text-red-600" />
                <span>contacto@onimask.ec</span>
              </p>
            </div>

            {/* Redes sociales */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-black text-white mb-6 italic tracking-widest">Síguenos</h3>
              <div className="flex justify-center md:justify-start gap-6 text-3xl">
                <a href="https://www.instagram.com/onimask_ec/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600 transition-all hover:-translate-y-1">
                  <FaInstagram />
                </a>
                <a href="https://www.tiktok.com/@onimask_ec" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600 transition-all hover:-translate-y-1">
                  <FaTiktok />
                </a>
                <a href="https://www.facebook.com/onimaskEC" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600 transition-all hover:-translate-y-1">
                  <FaFacebookF />
                </a>
                <a href="https://wa.me/593996635477" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600 transition-all hover:-translate-y-1">
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>

          {/* EL MAPA ORIGINAL (No lo vuelvo a tocar jaja) */}
          <div className="flex-1 rounded-2xl overflow-hidden shadow-2xl border border-white/10 min-h-[450px] md:h-auto">
            <iframe
              title="Ubicación Onimask"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.202334053911!2d-78.487008!3d-0.177093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a6fe4024227%3A0x7d65b7501a3556d4!2sOnimask!5e0!3m2!1ses!2sec!4v1716323145678!5m2!1ses!2sec"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0 grayscale hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}