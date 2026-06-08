import React, { useState } from "react";
import { MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

export const Register = () => {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {

      await api.post("/auth/register", {
        name,
        email,
        password
      });

      navigate("/login");

    } catch (error) {
      console.error(error);
      alert("Erro ao cadastrar usuário");
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center p-4">

      <div className="bg-white max-w-md w-full rounded-2xl shadow-xl p-8 border border-slate-100">

        <h2 className="text-2xl font-black text-slate-900 text-center mb-6">
          Criar Conta no BAC
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Nome Completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl"
          />

          <input
            type="email"
            placeholder="Seu E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl"
          />

          <input
            type="password"
            placeholder="Crie uma Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl"
          />

          <button
            type="submit"
            className="w-full bg-primary text-white font-bold p-3 rounded-xl"
          >
            Criar Minha Conta
          </button>

        </form>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center">

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">

            <span className="text-sm font-bold">
              É um Representante de Supermercado?
            </span>

            <div className="mt-3">

              <a
                href="https://wa.me/5516999858806"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg inline-flex gap-2"
              >
                <MessageSquare size={16}/>
                Entre em contato por aqui!
              </a>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};