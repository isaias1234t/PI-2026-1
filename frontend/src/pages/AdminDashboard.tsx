import React from "react";
import { Shield, Users, BarChart2, ShieldCheck, AlertCircle } from "lucide-react";

export const AdminDashboard = () => {
  return (
    <div className="bg-secondary min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="pb-8 border-b border-slate-200 mb-8">
          <div className="flex items-center gap-2 text-red-600 font-bold text-sm uppercase tracking-wider">
            <Shield className="h-4 w-4" /> Controle do Sistema
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800 mt-1">Painel Administrativo Geral</h1>
        </div>

        {/* Overview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card Usuários */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-500 font-semibold text-sm">
                <Users className="h-4 w-4" /> Usuários Registrados
              </div>
              <div className="text-4xl font-black text-slate-800 mt-4">12,840</div>
              <span className="text-xs text-green-600 font-bold mt-2 inline-block">+14% este mês</span>
            </div>
          </div>

          {/* Card Mercados Vinculados */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-500 font-semibold text-sm">
                <BarChart2 className="h-4 w-4" /> Mercados Ativos
              </div>
              <div className="text-4xl font-black text-slate-800 mt-4">42</div>
              <span className="text-xs text-slate-500 mt-2 inline-block">3 pendentes de aprovação</span>
            </div>
          </div>

          {/* Card Status de Integração */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-500 font-semibold text-sm">
                <ShieldCheck className="h-4 w-4" /> Status dos Serviços
              </div>
              <div className="text-4xl font-black text-green-600 mt-4">100%</div>
              <div className="flex items-center gap-1 text-xs text-slate-500 mt-2">
                <AlertCircle className="h-3 w-3 text-emerald-500" /> API Backend operacional
              </div>
            </div>
          </div>
        </div>

        {/* Gerenciamento do Admin */}
        <div className="mt-8 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h3 className="font-bold text-slate-800 text-lg mb-4">Ações Rápidas de Auditoria</h3>
          <div className="flex flex-wrap gap-3">
            <button className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-2.5 px-4 rounded-xl text-sm transition">Moderar Denúncias de Preço</button>
            <button className="border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2.5 px-4 rounded-xl text-sm transition">Aprovar Novos Mercados</button>
          </div>
        </div>
      </div>
    </div>
  );
};