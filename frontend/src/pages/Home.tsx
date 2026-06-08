import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { Navbar } from "../components/Navbar";
import { ProductCarousel } from "../components/ProductCarousel";
import { ProductCard } from "../components/ProductCard";
import { api } from "../services/api";

export const Home = () => {
  const [query, setQuery] = useState("");
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [markets, setMarkets] = useState<any[]>([]);
  const [marketProducts, setMarketProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [categoryProducts, setCategoryProducts] = useState<any[]>([]);
  const [selectedMarket, setSelectedMarket] = useState<string | null>(null);
  const navigate = useNavigate();

  const categoryIcons: Record<string, string> = {
    "Mercearia": "🛒", "Laticínios": "🥛", "Açougue": "🍖", "Hortifruti": "🥬",
    "Limpeza": "🧼", "Higiene": "🪥", "Bebidas": "🥤", "Padaria": "🍞",
    "Pet": "🐶", "Congelados": "❄️"
  };

  useEffect(() => {
    api.get("/products").then((res) => {
      const shuffled = [...res.data].sort(() => Math.random() - 0.5).slice(0, 15);
      setFeaturedProducts(shuffled);
    }).catch(console.error);

    api.get("/markets").then((res) => setMarkets(res.data)).catch(console.error);

    api.get("/categories").then((res) => setCategories(res.data)).catch(console.error);
  }, []);

  const loadMarket = async (marketId: string) => {
    setSelectedMarket(marketId);
    setSelectedCategory(null);
    try {
      const response = await api.get(`/products/search?market=${marketId}`);
      setMarketProducts(response.data);
    } catch (err) {
      console.error("Erro ao carregar produtos do mercado", err);
    }
  };

  const loadCategory = async (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedMarket(null);
    try {
      const response = await api.get(`/products/search?categoryId=${categoryId}`);
      setCategoryProducts(response.data);
    } catch (err) {
      console.error("Erro ao carregar produtos da categoria", err);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${query}`);
  };

  return (
    <>
      <Navbar />
      <div className="bg-secondary min-h-screen">

        {/* Hero */}
        <div className="bg-gradient-to-r from-primary to-green-700 text-white py-20 px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Economia inteligente de verdade
          </h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90 mb-8">
            Compare os preços dos supermercados da sua região e monte a lista ideal pelo menor valor.
          </p>
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto bg-white rounded-xl shadow-2xl p-2 flex items-center">
            <Search className="text-slate-400 ml-3 w-6 h-6" />
            <input
              type="text"
              placeholder="O que você procura hoje? Arroz, leite, café..."
              className="w-full p-3 text-slate-800 focus:outline-none font-medium"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="bg-primary hover:bg-green-600 px-6 py-3 rounded-lg text-white font-bold transition">
              Pesquisar
            </button>
          </form>
        </div>

        {/* Carrossel */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-black mb-6">Ofertas em Destaque</h2>
          <ProductCarousel products={featuredProducts} />
        </section>

        {/* Mercados */}
        <section className="max-w-7xl mx-auto px-4 py-8">
          <h2 className="text-3xl font-black mb-6">Filtre por Mercado</h2>
          <div className="flex flex-wrap gap-3">
            {markets.map((market: any) => (
              <button
                key={market.id}
                onClick={() => loadMarket(market.id)}
                className={`px-4 py-2 rounded-lg border font-semibold transition ${
                  selectedMarket === market.id
                    ? "bg-primary text-white border-primary"
                    : "bg-white border-slate-200 hover:border-primary text-slate-700"
                }`}
              >
                {market.name}
              </button>
            ))}
          </div>

          {selectedMarket && marketProducts.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Produtos do Mercado Selecionado</h3>
              <div className="grid md:grid-cols-4 gap-4">
                {marketProducts.slice(0, 8).map((p: any) => (
                  <ProductCard key={p.id} name={p.name} market={p.supermarketName} price={p.price} imageUrl={p.imageUrl} product={p} />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Categorias */}
        <section className="max-w-7xl mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Navegar por Categorias</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {categories.map((c: any) => (
              <div
                key={c.id}
                onClick={() => loadCategory(c.id)}
                className={`p-6 rounded-xl border text-center cursor-pointer transition shadow-sm hover:shadow-md ${
                  selectedCategory === c.id
                    ? "bg-primary text-white border-primary"
                    : "bg-white border-slate-100 hover:border-primary text-slate-700"
                }`}
              >
                <span className="text-3xl block mb-2">{categoryIcons[c.name] || "📦"}</span>
                <span className="font-semibold text-sm">{c.name}</span>
              </div>
            ))}
          </div>

          {selectedCategory && (
            <div className="mt-6">
              {categoryProducts.length === 0 ? (
                <p className="text-slate-400 text-center py-8">Nenhum produto encontrado nesta categoria.</p>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-slate-800 mb-4">Produtos da Categoria</h3>
                  <div className="grid md:grid-cols-4 gap-4">
                    {categoryProducts.slice(0, 8).map((p: any) => (
                      <ProductCard key={p.id} name={p.name} market={p.supermarketName} price={p.price} imageUrl={p.imageUrl} product={p} />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </section>

        <div className="pb-16" />
      </div>
    </>
  );
};
