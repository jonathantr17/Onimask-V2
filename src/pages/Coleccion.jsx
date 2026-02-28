import { useState, useEffect, useMemo } from "react";
import { db } from "../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, ChevronUp, X, ShoppingCart, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Coleccion() {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todos");
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState(["Todos"]);
  const [cargando, setCargando] = useState(true);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [mostrarBuscador, setMostrarBuscador] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const cargarDatos = async () => {
      setCargando(true);
      try {
        const queryProductos = await getDocs(collection(db, "productos"));
        const prods = queryProductos.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            nombre: data.nombre || "",
            precio: data.precio || 0,
            descripcion: data.descripcion || "",
            imagenUrl: data.imagenUrl || "",
            categoria: data.categoria?.toLowerCase() || "",
            destacado: data.destacado || false,
          };
        });
        setProductos(prods);

        const queryCategorias = await getDocs(collection(db, "categorias"));
        const cats = queryCategorias.docs
          .map(doc => doc.data().nombre?.toLowerCase())
          .filter(Boolean);

        const categoriasConProductos = cats.filter(cat =>
          prods.some(p => p.categoria === cat)
        );

        setCategorias(["Todos", ...categoriasConProductos]);
      } catch (error) {
        console.error("Error cargando datos:", error);
      }
      setCargando(false);
    };
    cargarDatos();
  }, []);

  // FUNCIÓN DE WHATSAPP LIMPIA
  const handleWhatsAppBuy = (producto) => {
    const telefono = "593996635477";
    const mensaje = encodeURIComponent(
      `Hola Onimask. Me interesa comprar este producto: ` +
      `${producto.nombre} - Precio: $${producto.precio}. ` +
      `Tienen stock disponible?`
    );
    window.open(`https://wa.me/${telefono}?text=${mensaje}`, "_blank");
  };

  const productosFiltrados = useMemo(() => {
    return productos.filter((producto) => {
      const coincideBusqueda = producto.nombre.toLowerCase().includes(busqueda.toLowerCase());
      const coincideCategoria =
        categoriaSeleccionada === "Todos" || producto.categoria === categoriaSeleccionada.toLowerCase();
      return coincideBusqueda && coincideCategoria;
    });
  }, [productos, busqueda, categoriaSeleccionada]);

  return (
    <section className="bg-black pt-32 pb-16 text-white min-h-screen relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,_rgba(220,38,38,0.05)_0%,_transparent_50%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row gap-8 relative z-10">

        {/* SIDEBAR DE FILTROS */}
        <aside className="w-full md:w-72 flex flex-col gap-6">
          <div className="bg-zinc-950 border border-white/5 p-6 rounded-2xl shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black italic uppercase tracking-tighter text-red-600">Filtros</h3>
              <button onClick={() => setMostrarBuscador(!mostrarBuscador)} className="md:hidden">
                {mostrarBuscador ? <ChevronUp /> : <ChevronDown />}
              </button>
            </div>

            <AnimatePresence>
              {mostrarBuscador && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden flex flex-col gap-6"
                >
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Buscar pieza..."
                      value={busqueda}
                      onChange={(e) => setBusqueda(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-black border border-white/10 text-white focus:border-red-600 transition-all outline-none text-sm font-bold uppercase italic"
                    />
                  </div>

                  <div>
                    <h4 className="text-sm font-black uppercase italic text-gray-500 mb-4 tracking-widest">Categorías</h4>
                    <div className="flex flex-col gap-2">
                      {categorias.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setCategoriaSeleccionada(cat)}
                          className={`group flex items-center justify-between px-4 py-3 rounded-xl border transition-all duration-300 ${categoriaSeleccionada.toLowerCase() === cat.toLowerCase()
                            ? "bg-red-600 border-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.2)]"
                            : "bg-white/5 border-white/5 text-gray-400 hover:border-white/20"
                            }`}
                        >
                          <span className="font-black uppercase italic text-sm tracking-tighter">
                            {cat}
                          </span>
                          <div className={`w-2 h-2 rounded-full transition-all ${categoriaSeleccionada.toLowerCase() === cat.toLowerCase() ? "bg-white scale-125" : "bg-white/10 group-hover:bg-red-600"
                            }`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </aside>

        {/* LISTA DE PRODUCTOS */}
        <div className="flex-1">
          <header className="mb-12 text-center md:text-left">
            <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4">
              Nuestra <span className="text-red-600">Colección</span>
            </h2>
            <div className="h-1 w-24 bg-red-600 mx-auto md:mx-0 rounded-full" />
          </header>

          {cargando ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-[3/4] bg-zinc-900 animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : productosFiltrados.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8"
            >
              <AnimatePresence>
                {productosFiltrados.map((producto) => (
                  <motion.div
                    key={producto.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ y: -10 }}
                    onClick={() => setProductoSeleccionado(producto)}
                    className="group relative bg-zinc-950 rounded-2xl overflow-hidden border border-white/5 cursor-pointer flex flex-col"
                  >
                    <div className="aspect-[4/5] overflow-hidden relative">
                      <img
                        src={producto.imagenUrl}
                        alt={producto.nombre}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                        <span className="bg-red-600 text-white font-black uppercase italic text-xs py-2 px-6 rounded-full">Ver Detalles</span>
                      </div>
                    </div>

                    <div className="p-4 bg-zinc-950 border-t border-white/5">
                      <h3 className="text-white text-xs md:text-sm font-black uppercase italic tracking-tighter truncate mb-1">
                        {producto.nombre}
                      </h3>
                      <p className="text-red-600 font-black italic text-base">${producto.precio}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-20 bg-zinc-950 rounded-3xl border border-dashed border-white/10">
              <p className="text-gray-500 font-black italic uppercase">No se encontraron piezas en esta categoría</p>
            </div>
          )}
        </div>
      </div>

      {/* MODAL DE PRODUCTO (CON Z-INDEX 150) */}
      <AnimatePresence>
        {productoSeleccionado && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            // z-[150] para estar sobre el Navbar
            className="fixed inset-0 bg-black/95 backdrop-blur-xl flex justify-center items-center z-[150] p-4"
            onClick={() => setProductoSeleccionado(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-950 border border-white/10 rounded-[2.5rem] max-w-5xl w-full flex flex-col md:flex-row overflow-hidden relative shadow-[0_0_50px_rgba(255,0,0,0.1)] h-auto md:max-h-[90vh]"
            >
              <button onClick={() => setProductoSeleccionado(null)} className="absolute top-6 right-6 z-50 text-white/50 hover:text-red-600 transition-all text-4xl">&times;</button>

              <div className="md:w-1/2 h-64 md:h-full">
                <img
                  src={productoSeleccionado.imagenUrl}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="md:w-1/2 p-8 md:p-14 flex flex-col text-white">
                <span className="text-red-600 font-black uppercase italic tracking-widest text-sm mb-2">{productoSeleccionado.categoria}</span>
                <h3 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter leading-none mb-6">
                  {productoSeleccionado.nombre}
                </h3>

                <div className="flex-grow overflow-y-auto mb-8 pr-2 custom-scrollbar">
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed italic">
                    {productoSeleccionado.descripcion}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5 mt-auto">
                  <div className="w-full sm:w-auto">
                    <p className="text-gray-500 text-[10px] uppercase font-black tracking-[0.2em] mb-1">Precio Unitario</p>
                    <p className="text-5xl md:text-7xl font-black text-red-600 italic tracking-tighter leading-none">${productoSeleccionado.precio}</p>
                  </div>
                  <div className="flex gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => addToCart(productoSeleccionado)}
                      className="flex-1 sm:flex-none bg-white text-black px-6 py-4 rounded-2xl font-black uppercase italic tracking-widest transition-transform active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Plus size={20} />
                    </button>
                    <button
                      onClick={() => handleWhatsAppBuy(productoSeleccionado)}
                      className="flex-1 sm:flex-none bg-red-600 hover:bg-red-700 text-white px-8 md:px-12 py-4 md:py-6 rounded-2xl font-black uppercase italic tracking-widest shadow-xl shadow-red-900/20 flex items-center gap-3 transition-transform active:scale-95"
                    >
                      <ShoppingCart size={20} /> Comprar
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}