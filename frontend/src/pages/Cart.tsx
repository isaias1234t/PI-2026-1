import React, { useContext } from "react";
import { Navbar } from "../components/Navbar";
import { CartContext } from "../contexts/CartContext";
import { Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export const Cart = () => {
  const { items, removeItem, clearCart, total, count } = useContext(CartContext);

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-slate-700 mb-2">Seu carrinho está vazio</h2>
          <p className="text-slate-500 mb-6">Pesquise produtos e adicione ao carrinho para comparar preços.</p>
          <Link to="/" className="bg-primary text-white font-bold px-6 py-3 rounded-xl hover:bg-green-600 transition inline-flex items-center gap-2">
            <ArrowLeft size={18} /> Voltar às compras
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-black text-slate-800">Carrinho ({count} {count === 1 ? "item" : "itens"})</h2>
          <button onClick={clearCart} className="text-red-500 hover:text-red-700 text-sm font-semibold flex items-center gap-1">
            <Trash2 size={16} /> Limpar tudo
          </button>
        </div>

        <div className="space-y-4 mb-8">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-4 shadow-sm">
              <img
                src={item.imageUrl || "https://placehold.co/80x80?text=Produto"}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-400 font-bold uppercase">{item.supermarketName}</p>
                <h4 className="font-bold text-slate-800 truncate">{item.name}</h4>
                <p className="text-sm text-slate-500">Qtd: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-black text-primary">R$ {(Number(item.price) * item.quantity).toFixed(2)}</p>
                <p className="text-xs text-slate-400">R$ {Number(item.price).toFixed(2)} /un</p>
              </div>
              <button onClick={() => removeItem(item.id)} className="text-slate-400 hover:text-red-500 transition p-1">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border-2 border-primary p-6 shadow-sm">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-slate-500 text-sm">Total estimado</p>
              <p className="text-4xl font-black text-slate-900">R$ {total.toFixed(2)}</p>
            </div>
            <div className="text-right space-y-2">
              <Link
                to="/lists"
                className="block bg-primary hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl transition text-center"
              >
                Otimizar Lista
              </Link>
              <p className="text-xs text-slate-400">Compare qual mercado é mais barato</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
