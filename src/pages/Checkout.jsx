import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { ChevronRight, ChevronLeft, CreditCard, Truck, Store, CheckCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
    const { cart } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        telefono: "",
        metodoEnvio: "servientrega", // o 'retiro'
        direccion: "",
        ciudad: "",
        tarjetaNombre: "",
        tarjetaNumero: "",
        tarjetaExpiracion: "",
        tarjetaCVC: ""
    });

    const total = cart.reduce((acc, item) => acc + (item.price || item.precio || 0), 0);
    const envioBase = formData.metodoEnvio === "servientrega" ? 5 : 0;
    const totalFinal = total + envioBase;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    if (cart.length === 0 && step !== 4) {
        return (
            <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
                <h2 className="text-3xl font-black uppercase italic mb-4">El carrito está vacío</h2>
                <button
                    onClick={() => navigate("/coleccion")}
                    className="bg-red-600 px-8 py-3 rounded-xl font-bold uppercase italic"
                >
                    Ir a la colección
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white pt-12 pb-24 px-4 md:px-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">

                {/* Lado Izquierdo: Pasos del Checkout */}
                <div className="lg:col-span-7">
                    <button
                        onClick={() => step === 1 ? navigate("/") : prevStep()}
                        className="flex items-center gap-2 text-gray-500 hover:text-red-500 mb-8 transition-colors uppercase font-black italic text-xs tracking-widest"
                    >
                        <ArrowLeft size={16} /> {step === 1 ? "Volver al inicio" : "Paso anterior"}
                    </button>

                    <div className="flex gap-4 mb-12">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${step >= i ? "bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)]" : "bg-zinc-800"
                                    }`}
                            />
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="space-y-8"
                            >
                                <header>
                                    <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-2">Datos <span className="text-red-600">Personales</span></h1>
                                    <p className="text-gray-500 font-medium italic">Ingresa tus datos para procesar el pedido.</p>
                                </header>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">Nombre Completo</label>
                                        <input
                                            type="text" name="nombre" value={formData.nombre} onChange={handleInputChange}
                                            className="w-full bg-zinc-900 border border-white/5 p-4 rounded-xl focus:border-red-600 outline-none transition-all italic font-bold"
                                            placeholder="Ej. Juan Pérez"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">Email</label>
                                        <input
                                            type="email" name="email" value={formData.email} onChange={handleInputChange}
                                            className="w-full bg-zinc-900 border border-white/5 p-4 rounded-xl focus:border-red-600 outline-none transition-all italic font-bold"
                                            placeholder="juan@ejemplo.com"
                                        />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">Teléfono</label>
                                        <input
                                            type="tel" name="telefono" value={formData.telefono} onChange={handleInputChange}
                                            className="w-full bg-zinc-900 border border-white/5 p-4 rounded-xl focus:border-red-600 outline-none transition-all italic font-bold"
                                            placeholder="+593 ..."
                                        />
                                    </div>
                                </div>

                                <button
                                    onClick={nextStep}
                                    disabled={!formData.nombre || !formData.email || !formData.telefono}
                                    className="w-full md:w-auto bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-12 py-5 rounded-2xl font-black uppercase italic tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95"
                                >
                                    Continuar <ChevronRight size={20} />
                                </button>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="space-y-8"
                            >
                                <header>
                                    <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-2">Método de <span className="text-red-600">Entrega</span></h1>
                                    <p className="text-gray-500 font-medium italic">¿Cómo quieres recibir tu pedido?</p>
                                </header>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <button
                                        onClick={() => setFormData(prev => ({ ...prev, metodoEnvio: "servientrega" }))}
                                        className={`p-6 rounded-2xl border transition-all text-left flex flex-col gap-4 ${formData.metodoEnvio === "servientrega" ? "bg-red-600 border-red-600" : "bg-zinc-900 border-white/5 hover:border-white/20"
                                            }`}
                                    >
                                        <Truck size={32} />
                                        <div>
                                            <h3 className="font-black uppercase italic text-lg tracking-tighter">Servientrega</h3>
                                            <p className={`text-xs italic ${formData.metodoEnvio === "servientrega" ? "text-white/80" : "text-gray-500"}`}>
                                                Envío a todo Ecuador (24-48h). Costo: $5.00
                                            </p>
                                        </div>
                                    </button>

                                    <button
                                        onClick={() => setFormData(prev => ({ ...prev, metodoEnvio: "retiro" }))}
                                        className={`p-6 rounded-2xl border transition-all text-left flex flex-col gap-4 ${formData.metodoEnvio === "retiro" ? "bg-red-600 border-red-600" : "bg-zinc-900 border-white/5 hover:border-white/20"
                                            }`}
                                    >
                                        <Store size={32} />
                                        <div>
                                            <h3 className="font-black uppercase italic text-lg tracking-tighter">Retiro Local</h3>
                                            <p className={`text-xs italic ${formData.metodoEnvio === "retiro" ? "text-white/80" : "text-gray-500"}`}>
                                                Retira en nuestro showroom. Gratis.
                                            </p>
                                        </div>
                                    </button>
                                </div>

                                {formData.metodoEnvio === "servientrega" && (
                                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">Ciudad</label>
                                            <input
                                                type="text" name="ciudad" value={formData.ciudad} onChange={handleInputChange}
                                                className="w-full bg-zinc-900 border border-white/5 p-4 rounded-xl focus:border-red-600 outline-none transition-all italic font-bold"
                                                placeholder="Ej. Guayaquil"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">Dirección de Envío</label>
                                            <input
                                                type="text" name="direccion" value={formData.direccion} onChange={handleInputChange}
                                                className="w-full bg-zinc-900 border border-white/5 p-4 rounded-xl focus:border-red-600 outline-none transition-all italic font-bold"
                                                placeholder="Calle principal y secundaria..."
                                            />
                                        </div>
                                    </motion.div>
                                )}

                                <button
                                    onClick={nextStep}
                                    disabled={formData.metodoEnvio === "servientrega" && (!formData.ciudad || !formData.direccion)}
                                    className="w-full md:w-auto bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-12 py-5 rounded-2xl font-black uppercase italic tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95"
                                >
                                    Continuar al Pago <ChevronRight size={20} />
                                </button>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="space-y-8"
                            >
                                <header>
                                    <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-2">Pago con <span className="text-red-600">Tarjeta</span></h1>
                                    <p className="text-gray-500 font-medium italic">Simulación de pago seguro.</p>
                                </header>

                                <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-[2rem] space-y-8">
                                    <div className="flex justify-between items-center bg-zinc-950 p-4 rounded-xl border border-white/5">
                                        <CreditCard size={32} className="text-red-600" />
                                        <div className="flex gap-2">
                                            <div className="w-8 h-5 bg-zinc-800 rounded"></div>
                                            <div className="w-8 h-5 bg-zinc-800 rounded"></div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">Nombre en la tarjeta</label>
                                            <input
                                                type="text" name="tarjetaNombre" value={formData.tarjetaNombre} onChange={handleInputChange}
                                                className="w-full bg-black border border-white/10 p-4 rounded-xl focus:border-red-600 outline-none transition-all italic font-bold"
                                                placeholder="TITULAR DE LA TARJETA"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">Número de tarjeta</label>
                                            <input
                                                type="text" name="tarjetaNumero" value={formData.tarjetaNumero} onChange={handleInputChange}
                                                className="w-full bg-black border border-white/10 p-4 rounded-xl focus:border-red-600 outline-none transition-all italic font-bold"
                                                placeholder="XXXX XXXX XXXX XXXX"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">Expiración</label>
                                                <input
                                                    type="text" name="tarjetaExpiracion" value={formData.tarjetaExpiracion} onChange={handleInputChange}
                                                    className="w-full bg-black border border-white/10 p-4 rounded-xl focus:border-red-600 outline-none transition-all italic font-bold"
                                                    placeholder="MM/YY"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase font-black tracking-widest text-gray-400">CVC</label>
                                                <input
                                                    type="text" name="tarjetaCVC" value={formData.tarjetaCVC} onChange={handleInputChange}
                                                    className="w-full bg-black border border-white/10 p-4 rounded-xl focus:border-red-600 outline-none transition-all italic font-bold"
                                                    placeholder="***"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    disabled={true}
                                    className="w-full bg-zinc-800 text-gray-500 py-6 rounded-2xl font-black uppercase italic tracking-[0.2em] text-lg cursor-not-allowed opacity-50"
                                >
                                    PAGO BLOQUEADO
                                </button>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center space-y-8 flex flex-col items-center py-12"
                            >
                                <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4">
                                    <CheckCircle size={64} />
                                </div>
                                <header>
                                    <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4">¡Compra <span className="text-red-600">Exitosa</span>!</h1>
                                    <p className="text-gray-400 font-medium italic mb-2">Gracias por confiar en ONIMASK.</p>
                                    <p className="text-xs text-zinc-600 uppercase font-bold tracking-widest">Orden #ONI-{(Math.random() * 10000).toFixed(0)}</p>
                                </header>

                                <div className="bg-zinc-950 border border-white/5 p-8 rounded-3xl w-full max-w-sm text-left">
                                    <h3 className="text-[10px] uppercase font-black tracking-widest text-gray-500 mb-4">Resumen de envío</h3>
                                    <p className="text-sm font-bold italic mb-1 text-white">{formData.nombre}</p>
                                    <p className="text-sm text-gray-500 italic mb-4">{formData.email}</p>
                                    <p className="text-xs uppercase font-black italic text-red-600">
                                        {formData.metodoEnvio === "servientrega" ? `Envío a ${formData.ciudad}` : "Retiro en Local"}
                                    </p>
                                </div>

                                <button
                                    onClick={() => window.location.href = "/"}
                                    className="bg-white text-black px-12 py-4 rounded-xl font-black uppercase italic tracking-widest transition-transform hover:scale-105"
                                >
                                    Regresar al Inicio
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Lado Derecho: Resumen del Carrito */}
                {step !== 4 && (
                    <aside className="lg:col-span-5">
                        <div className="bg-zinc-950 border border-white/5 rounded-[2.5rem] p-8 md:p-10 sticky top-12">
                            <h2 className="text-2xl font-black uppercase italic tracking-tighter mb-8 border-b border-white/5 pb-6 text-white">Resumen</h2>

                            <div className="space-y-6 max-h-[40vh] overflow-y-auto mb-8 pr-2 custom-scrollbar">
                                {cart.map((item, index) => (
                                    <div key={index} className="flex gap-4 items-center">
                                        <div className="w-16 h-20 bg-zinc-900 rounded-xl overflow-hidden border border-white/5 shrink-0">
                                            <img src={item.image || item.imagenUrl} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="text-xs font-black uppercase italic text-white leading-tight">{item.name || item.nombre}</h4>
                                            <p className="text-red-500 font-black italic text-sm mt-1">${item.price || item.precio}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4 border-t border-white/5 pt-8">
                                <div className="flex justify-between text-gray-400 font-bold italic text-sm">
                                    <span>Subtotal</span>
                                    <span>${total}</span>
                                </div>
                                <div className="flex justify-between text-gray-400 font-bold italic text-sm">
                                    <span>Envío</span>
                                    <span>${envioBase.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between items-end pt-4">
                                    <span className="text-xs uppercase font-black tracking-widest text-gray-500 mb-1">Total a Pagar</span>
                                    <span className="text-4xl font-black text-white italic tracking-tighter">${totalFinal}</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                )}
            </div>
        </div>
    );
}
