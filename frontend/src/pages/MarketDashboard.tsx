import React from "react";
import { Store, Plus, FileText, Settings, TrendingUp } from "lucide-react";

export const MarketDashboard = () => {
  return (
    <div className="bg-secondary min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between pb-8 border-b border-slate-200 mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
              <Store className="h-4 w-4" /> Portal do Supermercado
            </div>
            <h1 className="text-3xl font-extrabold text-slate-800 mt-1">Painel do Lojista</h1>
          </div>
          <button className="bg-primary hover:bg-green-600 text-white font-bold py-3 px-5 rounded-xl flex items-center gap-2 transition shadow-md self-start md:self-auto">
            <Plus className="h-5 w-5" /> Atualizar Tabela de Preços
          </button>
        </div>

        {/* Estatísticas Simples */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-slate-500 font-medium text-sm">Itens Ativos no Catálogo</div>
            <div className="text-3xl font-black text-slate-800 mt-2">1,420</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-slate-500 font-medium text-sm">Listas que Incluem seu Mercado</div>
            <div className="text-3xl font-black text-slate-800 mt-2">348</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <div className="text-slate-500 font-medium text-sm">Competitividade Geral</div>
              <div className="text-3xl font-black text-green-600 mt-2">Alta</div>
            </div>
            <TrendingUp className="h-8 w-8 text-green-500 opacity-80" />
          </div>
        </div>

        {/* Conteúdo Central */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="text-slate-400 h-6 w-6" />
            <h2 className="text-xl font-bold text-slate-800">Histórico Recente de Updates</h2>
          </div>
          <div className="text-center py-12 text-slate-400 font-medium border-2 border-dashed border-slate-200 rounded-xl">
            Nenhuma alteração em massa enviada nas últimas 24 horas.
          </div>
        </div>
      </div>
    </div>
  );
};