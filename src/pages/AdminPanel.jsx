import { useState, useEffect } from "react";
import { db, storage } from "../firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import "../index.css";

export default function PanelControl() {
  const [vista, setVista] = useState("productos");
  const [modoFormulario, setModoFormulario] = useState(false);

  const [productos, setProductos] = useState([]);
  const [ofertas, setOfertas] = useState([]);

  const [categorias, setCategorias] = useState([]);
  const [mostrandoNuevaCat, setMostrandoNuevaCat] = useState(false);
  const [nuevaCat, setNuevaCat] = useState("");
  const [agregandoCat, setAgregandoCat] = useState(false);
  const ORDEN_CATEGORIAS = ["camisas", "pantalones", "zapatos", "gorras", "accesorios"];

  const [editando, setEditando] = useState(null);

  // Campos productos
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagen, setImagen] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [destacado, setDestacado] = useState(false);

  // Campos ofertas
  const [offerTitle, setOfferTitle] = useState("");
  const [offerDiscount, setOfferDiscount] = useState("");
  const [offerPrice, setOfferPrice] = useState(""); // nuevo campo
  const [offerImage, setOfferImage] = useState(null);
  const [offerPreview, setOfferPreview] = useState(null);
  const [loadingOffer, setLoadingOffer] = useState(false);

  const [filtroCategoria, setFiltroCategoria] = useState("todos");

  // Cargar productos u ofertas
  useEffect(() => {
    const fetchDatos = async () => {
      if (vista === "productos") {
        const querySnapshot = await getDocs(collection(db, "productos"));
        setProductos(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } else {
        const querySnapshot = await getDocs(collection(db, "ofertas"));
        setOfertas(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      }
    };
    fetchDatos();
  }, [vista, loading, loadingOffer]);

  // Cargar categorías
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const snap = await getDocs(collection(db, "categorias"));
        if (!snap.empty) {
          let arr = snap.docs
            .map(d => (d.data()?.nombre || "").toString().trim().toLowerCase())
            .filter(Boolean);
          arr = Array.from(new Set(arr));
          if (arr.length) {
            const ordenadas = ORDEN_CATEGORIAS.filter(c => arr.includes(c))
              .concat(arr.filter(c => !ORDEN_CATEGORIAS.includes(c)));
            setCategorias(ordenadas);
            setCategoria(prev => (ordenadas.includes(prev) ? prev : ordenadas[0]));
          }
        }
      } catch (e) {
        console.warn("No se pudieron cargar categorías:", e);
      }
    };
    fetchCategorias();
  }, []);

  // Manejo archivos
  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setImagen(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };
  const handleOfferFileChange = (e) => {
    if (e.target.files[0]) {
      setOfferImage(e.target.files[0]);
      setOfferPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Limpiar formularios
  const limpiarFormularioProductos = () => {
    setNombre("");
    setPrecio("");
    setCategoria(categorias.length ? categorias[0] : "");
    setDescripcion("");
    setImagen(null);
    setPreview(null);
    setDestacado(false);
  };
  const limpiarFormularioOfertas = () => {
    setOfferTitle("");
    setOfferDiscount("");
    setOfferPrice(""); // limpiar precio
    setOfferImage(null);
    setOfferPreview(null);
  };

  // Cargar para editar
  const cargarProductoParaEditar = (prod) => {
    setNombre(prod.nombre);
    setPrecio(prod.precio);
    setCategoria(prod.categoria);
    setDescripcion(prod.descripcion);
    setPreview(prod.imagenUrl);
    setImagen(null);
    setDestacado(prod.destacado || false);
    setEditando({ tipo: "producto", id: prod.id });
    setModoFormulario(true);
  };
  const cargarOfertaParaEditar = (offer) => {
    setOfferTitle(offer.title);
    setOfferDiscount(offer.discount);
    setOfferPrice(offer.price); // cargar precio
    setOfferPreview(offer.imgUrl);
    setOfferImage(null);
    setEditando({ tipo: "oferta", id: offer.id });
    setModoFormulario(true);
  };

  // Eliminar documento
  const eliminarDocumento = async (tipo, id) => {
    if (!confirm(`¿Seguro que quieres eliminar este ${tipo}?`)) return;
    try {
      await deleteDoc(doc(db, tipo === "producto" ? "productos" : "ofertas", id));
      if (tipo === "producto") setLoading(!loading);
      else setLoadingOffer(!loadingOffer);
    } catch (error) {
      console.error("Error eliminando documento:", error);
      alert("No se pudo eliminar.");
    }
  };

  // Agregar categoría
  const agregarCategoria = async () => {
    const nombreLimpio = (nuevaCat || "").trim().toLowerCase();
    if (!nombreLimpio) return alert("Escribe un nombre de categoría.");
    if (categorias.some(c => c.toLowerCase() === nombreLimpio))
      return alert("Esa categoría ya existe.");
    try {
      setAgregandoCat(true);
      await addDoc(collection(db, "categorias"), {
        nombre: nombreLimpio,
        creadoEn: new Date(),
      });
      const nuevas = Array.from(new Set([...categorias, nombreLimpio]));
      setCategorias(nuevas);
      setCategoria(nombreLimpio);
      setNuevaCat("");
      setMostrandoNuevaCat(false);
    } catch (e) {
      console.error("Error agregando categoría:", e);
      alert("No se pudo agregar la categoría.");
    } finally {
      setAgregandoCat(false);
    }
  };

  // Guardar producto
  const guardarProducto = async (e) => {
    e.preventDefault();
    if (!nombre || !precio || !categoria || !descripcion || (!imagen && !preview)) {
      alert("Por favor llena todos los campos y selecciona una imagen");
      return;
    }
    setLoading(true);
    try {
      let imagenUrl = preview;
      if (imagen) {
        const storageRef = ref(storage, `productos/${imagen.name}-${Date.now()}`);
        await uploadBytes(storageRef, imagen);
        imagenUrl = await getDownloadURL(storageRef);
      }
      if (editando && editando.tipo === "producto") {
        const docRef = doc(db, "productos", editando.id);
        await updateDoc(docRef, { nombre, precio: Number(precio), categoria, descripcion, imagenUrl, destacado });
      } else {
        await addDoc(collection(db, "productos"), { nombre, precio: Number(precio), categoria, descripcion, imagenUrl, destacado, creadoEn: new Date() });
      }
      limpiarFormularioProductos();
      setEditando(null);
      setModoFormulario(false);
      alert("Producto guardado con éxito");
    } catch (error) {
      console.error("Error al guardar producto:", error);
      alert("Error al guardar producto");
    }
    setLoading(false);
  };

  // Guardar oferta
  const guardarOferta = async (e) => {
    e.preventDefault();
    if (!offerTitle || !offerDiscount || !offerPrice || (!offerImage && !offerPreview)) {
      alert("Por favor llena todos los campos y selecciona una imagen");
      return;
    }
    setLoadingOffer(true);
    try {
      let imgUrl = offerPreview;
      if (offerImage) {
        const storageRef = ref(storage, `ofertas/${offerImage.name}-${Date.now()}`);
        await uploadBytes(storageRef, offerImage);
        imgUrl = await getDownloadURL(storageRef);
      }
      if (editando && editando.tipo === "oferta") {
        const docRef = doc(db, "ofertas", editando.id);
        await updateDoc(docRef, { title: offerTitle, discount: offerDiscount, price: Number(offerPrice), imgUrl });
      } else {
        await addDoc(collection(db, "ofertas"), { title: offerTitle, discount: offerDiscount, price: Number(offerPrice), imgUrl, creadoEn: new Date() });
      }
      limpiarFormularioOfertas();
      setEditando(null);
      setModoFormulario(false);
      alert("Oferta guardada con éxito");
    } catch (error) {
      console.error("Error al guardar oferta:", error);
      alert("Error al guardar oferta");
    }
    setLoadingOffer(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-6 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 bg-opacity-90 rounded-xl shadow-xl p-6 flex flex-col gap-6">
        <h2 className="text-3xl font-extrabold text-red-600 mb-6 text-center drop-shadow-lg">Panel de Control</h2>
        <button onClick={() => { setVista("productos"); setModoFormulario(false); setEditando(null); }}
          className={`py-3 rounded-lg font-semibold text-lg transition ${vista === "productos" ? "bg-red-600 text-white shadow-lg" : "bg-gray-800 text-gray-300 hover:bg-red-600 hover:text-white"}`}>
          Productos
        </button>
        <button onClick={() => { setVista("ofertas"); setModoFormulario(false); setEditando(null); }}
          className={`py-3 rounded-lg font-semibold text-lg transition ${vista === "ofertas" ? "bg-red-600 text-white shadow-lg" : "bg-gray-800 text-gray-300 hover:bg-red-600 hover:text-white"}`}>
          Ofertas
        </button>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 max-w-4xl ml-8 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-extrabold text-red-600 drop-shadow-lg capitalize">
            {modoFormulario
              ? (vista === "productos" ? (editando ? "Editar Producto" : "Agregar Producto") : (editando ? "Editar Oferta" : "Agregar Oferta"))
              : (vista === "productos" ? "Productos" : "Ofertas")}
          </h2>
          {!modoFormulario && (
            <button onClick={() => { setModoFormulario(true); setEditando(null); if (vista === "productos") limpiarFormularioProductos(); else limpiarFormularioOfertas(); }}
              className="bg-red-600 hover:bg-red-700 text-white rounded-full w-12 h-12 flex items-center justify-center text-3xl font-bold transition"
              title={`Agregar ${vista === "productos" ? "Producto" : "Oferta"}`}>+</button>
          )}
        </div>

        {!modoFormulario ? (
          vista === "productos" ? (
            <>
              {productos.length > 0 && (
                <div className="mb-4">
                  <label className="text-gray-300 font-semibold mr-2">Filtrar por categoría:</label>
                  <select value={filtroCategoria} onChange={(e) => setFiltroCategoria(e.target.value)}
                    className="p-2 rounded bg-gray-800 text-white border border-gray-700">
                    <option value="todos">Todos</option>
                    {categorias.map((cat) => <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>)}
                  </select>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {productos.filter(p => filtroCategoria === "todos" || p.categoria === filtroCategoria).length === 0 && (
                  <p className="text-gray-400">No hay productos en esta categoría.</p>
                )}
                {productos.filter(p => filtroCategoria === "todos" || p.categoria === filtroCategoria).map((prod) => (
                  <div key={prod.id} className="bg-gray-800 rounded-lg shadow-md p-4 flex flex-col">
                    <img src={prod.imagenUrl} alt={prod.nombre} className="w-full h-48 object-cover rounded-md mb-4" />
                    <h3 className="text-xl font-bold text-red-600 mb-2 flex items-center gap-2">
                      {prod.nombre} {prod.destacado && <span title="Producto Destacado" className="text-yellow-400">★</span>}
                    </h3>
                    <p className="text-gray-300 mb-1">Categoría: {prod.categoria}</p>
                    <p className="text-gray-300 mb-1">Precio: ${Number(prod.precio).toFixed(2)}</p>
                    <p className="text-gray-400 mb-4">{prod.descripcion}</p>
                    <div className="mt-auto flex gap-2">
                      <button onClick={() => cargarProductoParaEditar(prod)} className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold py-2 px-4 rounded transition">Modificar</button>
                      <button onClick={() => eliminarDocumento("producto", prod.id)} className="bg-red-700 hover:bg-red-800 text-white font-semibold py-2 px-4 rounded transition">Eliminar</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ofertas.length === 0 && <p className="text-gray-400">No hay ofertas aún.</p>}
              {ofertas.map((offer) => (
                <div key={offer.id} className="bg-gray-800 rounded-lg shadow-md p-4 flex flex-col">
                  <img src={offer.imgUrl} alt={offer.title} className="w-full h-48 object-cover rounded-md mb-4" />
                  <h3 className="text-xl font-bold text-red-600 mb-2">{offer.title}</h3>
                  <p className="text-gray-300 mb-1">Descuento: {offer.discount}</p>
                  <p className="text-gray-300 mb-4">Precio: ${Number(offer.price).toFixed(2)}</p>
                  <div className="mt-auto flex gap-2">
                    <button onClick={() => cargarOfertaParaEditar(offer)} className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold py-2 px-4 rounded transition">Modificar</button>
                    <button onClick={() => eliminarDocumento("oferta", offer.id)} className="bg-red-700 hover:bg-red-800 text-white font-semibold py-2 px-4 rounded transition">Eliminar</button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <>
            {vista === "productos" && (
              <form onSubmit={guardarProducto} className="space-y-6 bg-gray-900 bg-opacity-90 rounded-xl shadow-xl p-8">
                <div>
                  <label className="block mb-2 font-semibold text-gray-300">Nombre</label>
                  <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                    placeholder="Ej. Camisa Oni" required />
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-gray-300">Precio (USD)</label>
                  <input type="number" min="0" step="0.01" value={precio} onChange={(e) => setPrecio(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                    placeholder="Ej. 25.00" required />
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-gray-300">Categoría</label>
                                    <select value={categoria} onChange={(e) => setCategoria(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition">
                    {categorias.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </option>
                    ))}
                  </select>
                  <button type="button" onClick={() => setMostrandoNuevaCat(!mostrandoNuevaCat)}
                    className="mt-2 text-sm text-red-500 hover:underline">
                    {mostrandoNuevaCat ? "Cancelar" : "Agregar nueva categoría"}
                  </button>
                  {mostrandoNuevaCat && (
                    <div className="mt-2 flex gap-2">
                      <input type="text" value={nuevaCat} onChange={(e) => setNuevaCat(e.target.value)}
                        className="flex-1 p-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400"
                        placeholder="Nombre categoría" />
                      <button type="button" onClick={agregarCategoria}
                        className={`bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition ${agregandoCat ? "opacity-50 cursor-not-allowed" : ""}`}
                        disabled={agregandoCat}>
                        Agregar
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-semibold text-gray-300">Descripción</label>
                  <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                    placeholder="Descripción del producto" required />
                </div>

                <div>
                  <label className="block mb-2 font-semibold text-gray-300">Imagen</label>
                  <input type="file" accept="image/*" onChange={handleFileChange}
                    className="w-full text-gray-300" />
                  {preview && <img src={preview} alt="Preview" className="mt-2 w-48 h-48 object-cover rounded-md" />}
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={destacado} onChange={(e) => setDestacado(e.target.checked)} />
                  <label className="text-gray-300">Producto destacado</label>
                </div>

                <div className="flex gap-4">
                  <button type="submit" disabled={loading}
                    className={`bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded transition ${loading ? "opacity-50 cursor-not-allowed" : ""}`}>
                    {loading ? "Guardando..." : "Guardar Producto"}
                  </button>
                  <button type="button" onClick={() => { limpiarFormularioProductos(); setModoFormulario(false); setEditando(null); }}
                    className="bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-6 rounded transition">
                    Cancelar
                  </button>
                </div>
              </form>
            )}

            {vista === "ofertas" && (
              <form onSubmit={guardarOferta} className="space-y-6 bg-gray-900 bg-opacity-90 rounded-xl shadow-xl p-8">
                <div>
                  <label className="block mb-2 font-semibold text-gray-300">Título</label>
                  <input type="text" value={offerTitle} onChange={(e) => setOfferTitle(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                    placeholder="Ej. Oferta Camisa Oni" required />
                </div>

                <div>
                  <label className="block mb-2 font-semibold text-gray-300">Descuento</label>
                  <input type="text" value={offerDiscount} onChange={(e) => setOfferDiscount(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                    placeholder="Ej. 50% off" required />
                </div>

                <div>
                  <label className="block mb-2 font-semibold text-gray-300">Precio (USD)</label>
                  <input type="number" min="0" step="0.01" value={offerPrice} onChange={(e) => setOfferPrice(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                    placeholder="Ej. 25.00" required />
                </div>

                <div>
                  <label className="block mb-2 font-semibold text-gray-300">Imagen</label>
                  <input type="file" accept="image/*" onChange={handleOfferFileChange}
                    className="w-full text-gray-300" />
                  {offerPreview && <img src={offerPreview} alt="Preview" className="mt-2 w-48 h-48 object-cover rounded-md" />}
                </div>

                <div className="flex gap-4">
                  <button type="submit" disabled={loadingOffer}
                    className={`bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded transition ${loadingOffer ? "opacity-50 cursor-not-allowed" : ""}`}>
                    {loadingOffer ? "Guardando..." : "Guardar Oferta"}
                  </button>
                  <button type="button" onClick={() => { limpiarFormularioOfertas(); setModoFormulario(false); setEditando(null); }}
                    className="bg-gray-700 hover:bg-gray-800 text-white font-semibold py-2 px-6 rounded transition">
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </main>
    </div>
  );
}