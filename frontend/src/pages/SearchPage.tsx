import React, { useEffect, useState, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../services/api";
import { ShoppingCart, TrendingDown, SlidersHorizontal } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { CartContext } from "../contexts/CartContext";

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [maxPrice, setMaxPrice] = useState(200);
  const [sliderMax, setSliderMax] = useState(200);
  const [loading, setLoading] = useState(true);
  const query = searchParams.get("q") || "";
  const { addItem } = useContext(CartContext);

  useEffect(() => {
    setLoading(true);
    api.get(`/products/search?q=${query}`).then((res) => {
      const sorted = res.data.sort((a: any, b: any) => a.price - b.price);
      setProducts(sorted);
      setFiltered(sorted);
      if (sorted.length > 0) {
        const top = Math.ceil(sorted[sorted.length - 1].price) + 10;
        setSliderMax(top);
        setMaxPrice(top);
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [query]);

  useEffect(() => {
    setFiltered(products.filter((p) => p.price <= maxPrice));
  }, [maxPrice, products]);

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Painel de Filtros */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit sticky top-20">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-lg text-slate-800">Filtrar Resultados</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm font-medium text-slate-600 mb-2">
                <span>Preço Máximo</span>
                <span className="text-primary font-bold">R$ {maxPrice.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0"
                max={sliderMax}
                step="0.50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>R$ 0,00</span>
                <span>R$ {sliderMax.toFixed(2)}</span>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-100 text-sm text-slate-500">
              <span className="font-semibold text-slate-700">{filtered.length}</span> produto{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="lg:col-span-3">
          <h2 className="text-xl font-black text-slate-800 mb-4">
            Resultados para: <span className="text-primary">"{query}"</span>
          </h2>
          {loading ? (
            <div className="text-center py-20 text-slate-400 font-medium">Buscando produtos...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-slate-400 font-medium">Nenhum produto encontrado para este filtro.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p, idx) => (
                <div key={p.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 relative flex flex-col justify-between hover:shadow-md transition">
                  {idx === 0 && (
                    <span className="absolute top-2 right-2 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      🏆 MELHOR PREÇO
                    </span>
                  )}
                  <div>
                    <img src={p.imageUrl || "https://placehold.co/400x300?text=Produto"} alt={p.name} className="w-full h-40 object-cover rounded-lg mb-3" />
                    <span className="text-xs font-bold text-slate-400 tracking-wide uppercase">{p.supermarketName}</span>
                    <h4 className="font-bold text-slate-800 text-base mt-1">{p.name}</h4>
                    <div className="flex items-center text-primary font-semibold text-xs mt-1 gap-1">
                      <TrendingDown className="w-3 h-3" /> <span>Preço monitorado</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-2xl font-black text-slate-900">R$ {Number(p.price).toFixed(2)}</span>
                    <button
                      onClick={() => addItem(p)}
                      className="bg-primary hover:bg-green-600 text-white p-2 rounded-lg transition"
                      title="Adicionar ao carrinho"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
