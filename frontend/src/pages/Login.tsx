import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lock, Mail, ArrowRight } from "lucide-react";
import { AuthContext } from "../contexts/AuthContext";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ email, password });
      // redirect based on role stored in AuthContext
      const stored = localStorage.getItem("bac_user");
      if (stored) {
        const u = JSON.parse(stored);
        if (u.role === "ROLE_ADMIN") navigate("/admin/dashboard");
        else if (u.role === "ROLE_MARKET") navigate("/market/dashboard");
        else navigate("/lists");
      }
    } catch (err: any) {
      const status = err?.response?.status;
      if (status === 401 || status === 403 || status === 400) {
        setError("E-mail ou senha incorretos. Verifique seus dados.");
      } else if (status === 404) {
        setError("Usuário não encontrado.");
      } else {
        setError("Erro ao conectar. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-secondary min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-800">Acesse sua conta</h2>
          <p className="text-slate-500 mt-2">Compare preços e gerencie suas compras</p>
        </div>

        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm font-medium px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
              <input
                type="email"
                required
                placeholder="seu@email.com"
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition text-slate-800"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition text-slate-800"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-green-600 disabled:opacity-60 text-white font-bold py-3 px-4 rounded-xl transition flex items-center justify-center space-x-2 group shadow-md"
          >
            <span>{loading ? "Entrando..." : "Entrar no sistema"}</span>
            {!loading && <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-sm text-slate-600">
            Não tem uma conta?{" "}
            <Link to="/register" className="text-primary font-bold hover:underline">
              Cadastre-se
            </Link>
          </p>
        </div>

        <div className="mt-4 bg-slate-50 rounded-xl p-3 text-xs text-slate-500 text-center">
          <strong>Contas de teste:</strong><br />
          admin@bac.com / admin123 &nbsp;|&nbsp; user@gmail.com / user123
        </div>
      </div>
    </div>
  );
};
