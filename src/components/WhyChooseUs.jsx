// src/components/WhyChooseUs.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const reasons = [
    {
      title: "Envío rápido",
      description: "Recibe tus productos en tiempo récord, directo a tu puerta.",
      icon: (
        <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 12h18M3 12l4 4m-4-4l4-4" />
          <path d="M21 16v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1" />
        </svg>
      ),
    },
    {
      title: "Devoluciones fáciles",
      description: "Si no te gusta, te ayudamos a devolverlo sin complicaciones.",
      icon: (
        <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M21 12a9 9 0 11-9-9" /><path d="M21 3v9h-9" />
        </svg>
      ),
    },
    {
      title: "Materiales sostenibles",
      description: "Nos preocupamos por el planeta usando tejidos eco-amigables.",
      icon: (
        <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 00-7 17l7-7 7 7a10 10 0 00-7-17z" />
        </svg>
      ),
    },
    {
      title: "Atención personalizada",
      description: "Te ayudamos a elegir lo mejor con soporte 24/7.",
      icon: (
        <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
        </svg>
      ),
    },
  ];

  const Card = ({ children, from, index }) => {
    const isActive = activeIndex === index;

    return (
      <motion.div
        initial={{ opacity: 0, x: from === "left" ? -60 : 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }} 
        transition={{ duration: 0.5, ease: "easeOut" }}
        whileHover={{ scale: 1.05, borderColor: "#ef4444" }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setActiveIndex(index)}
        className={`flex flex-col items-center pt-6 pb-10 px-6 border rounded-lg cursor-pointer bg-black
                    ${isActive ? "border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)] scale-105" : "border-gray-700 shadow-sm"}
                    transition-shadow duration-300`}
      >
        {children}
      </motion.div>
    );
  };

  return (
    <section className="pt-16 pb-32 bg-black overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        {/* TÍTULO PRINCIPAL CON ESTILO ONIMASK */}
        <h2 className="text-4xl md:text-5xl font-black mb-16 text-white uppercase italic tracking-tighter hover:text-red-600 transition-colors cursor-default">
          ¿Por qué elegirnos?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {reasons.map(({ title, description, icon }, index) => (
            <Card key={index} from={index % 2 === 0 ? "left" : "right"} index={index}>
              <div className="flex flex-col items-center gap-3 mb-4">
                {icon}
                {/* SUBTÍTULOS DE LAS CARDS CON ESTILO ONIMASK */}
                <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">
                  {title}
                </h3>
              </div>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">{description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}