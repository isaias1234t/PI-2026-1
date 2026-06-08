import React, { useState, useContext, useEffect } from "react";
import { api } from "../services/api";
import { CheckCircle, Zap, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { AuthContext } from "../contexts/AuthContext";
import { CartContext } from "../contexts/CartContext";

export const ShoppingListManager = () => {
  const { user } = useContext(AuthContext);
  const { items: cartItems, clearCart } = useContext(CartContext);
  const [lists, setLists] = useState<any[]>([]);
  const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const [optimization, setOptimization] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [newListName, setNewListName] = useState("");

  useEffect(() => {
    if (user?.id) {
      api.get(`/lists/user/${user.id}`).then((res) => setLists(res.data)).catch(console.error);
    }
  }, [user]);

  const createListFromCart = async () => {
    if (cartItems.length === 0) { alert("Seu carrinho está vazio!"); return; }
    const name = newListName.trim() || `Lista ${new Date().toLocaleDateString("pt-BR")}`;
    try {
      const res = await api.post("/lists", {
        userId: user?.id,
        name,
        items: cartItems.map((i) => ({ productId: i.id, quantity: i.quantity }))
      });
      setLists((prev) => [res.data, ...prev]);
      setSelectedListId(res.data.id);
      clearCart();
      setNewListName("");
      alert(`Lista "${name}" criada com ${cartItems.length} itens!`);
    } catch (err) {
      alert("Erro ao criar lista.");
    }
  };

  const optimize = async (listId: string) => {
    setLoading(true);
    setOptimization(null);
    try {
      const res = await api.get(`/lists/${listId}/optimize`);
      setOptimization(res.data);
      setSelectedListId(listId);
    } catch (err) {
      alert("Erro ao otimizar. Verifique se a lista tem itens.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-black text-slate-900 mb-1">Minhas Listas Inteligentes</h2>
        <p className="text-slate-500 mb-8">Nossa inteligência varre os supermercados e calcula onde sua compra total fecha mais barata.</p>

        {/* Criar lista do carrinho */}
        {cartItems.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <ShoppingBag className="text-primary w-6 h-6 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-bold text-slate-800">Você tem {cartItems.length} produto(s) no carrinho!</p>
              <p className="text-sm text-slate-500">Salve como lista para otimizar onde comprar mais barato.</p>
            </div>
            <div className="flex gap-2 items-center w-full sm:w-auto">
              <input
                type="text"
                placeholder="Nome da lista (opcional)"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                className="border border-slate-200 rounded-lg px-3 py-2 text-sm flex-1 sm:w-40"
              />
              <button onClick={createListFromCart} className="bg-primary text-white font-bold px-4 py-2 rounded-lg hover:bg-green-600 transition flex items-center gap-1 text-sm whitespace-nowrap">
                <Plus size={16} /> Salvar lista
              </button>
            </div>
          </div>
        )}

        {/* Listas salvas */}
        {lists.length > 0 && (
          <div className="mb-8">
            <h3 className="font-bold text-slate-700 mb-3">Listas Salvas</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {lists.map((list) => (
                <div key={list.id} className={`bg-white border rounded-xl p-4 flex items-center justify-between shadow-sm ${selectedListId === list.id ? "border-primary" : "border-slate-200"}`}>
                  <div>
                    <p className="font-bold text-slate-800">{list.name}</p>
                    <p className="text-xs text-slate-400">{list.items?.length || 0} itens</p>
                  </div>
                  <button
                    onClick={() => optimize(list.id)}
                    disabled={loading}
                    className="bg-primary hover:bg-green-600 disabled:opacity-50 text-white font-bold px-4 py-2 rounded-lg flex items-center gap-1 text-sm transition"
                  >
                    <Zap size={14} className="fill-white" /> Otimizar
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {lists.length === 0 && cartItems.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-40" />
            <p className="font-medium">Nenhuma lista ainda.</p>
            <p className="text-sm">Adicione produtos ao carrinho e salve como lista para otimizar!</p>
          </div>
        )}

        {loading && (
          <div className="text-center py-8 text-slate-500 font-medium">Analisando preços em todos os mercados...</div>
        )}

        {optimization && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-2xl shadow-xl md:col-span-1">
              <span className="text-xs uppercase tracking-widest font-bold text-green-400">🏆 Recomendação</span>
              <h3 className="text-3xl font-black mt-1">{optimization.bestMarketName}</h3>
              <div className="mt-6">
                <span className="text-sm opacity-70 block">Total Estimado</span>
                <span className="text-4xl font-extrabold text-white">R$ {Number(optimization.bestTotal).toFixed(2)}</span>
              </div>
              <div className="mt-4 bg-white/10 p-3 rounded-lg text-sm flex items-center gap-2">
                <CheckCircle className="text-green-400 w-5 h-5" />
                <span>{optimization.matchPercentage?.toFixed(0)}% dos seus itens disponíveis aqui</span>
              </div>
            </div>
            <div className="bg-white border-2 border-slate-100 rounded-2xl p-6 md:col-span-2 flex flex-col justify-between shadow-sm">
              <div>
                <h4 className="text-xl font-bold text-slate-800">Cenário Comparativo</h4>
                <p className="text-slate-500 text-sm mt-1">No segundo mercado mais barato ({optimization.secondMarketName}), a compra total ficaria em R$ {Number(optimization.secondTotal).toFixed(2)}.</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mt-4">
                <span className="text-sm font-bold text-green-800 block">Economia Direta no Bolso</span>
                <span className="text-3xl font-black text-primary">R$ {Number(optimization.savings).toFixed(2)} poupados</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
