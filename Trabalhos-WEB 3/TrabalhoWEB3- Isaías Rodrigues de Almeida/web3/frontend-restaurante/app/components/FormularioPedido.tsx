"use client";

import { FormEvent, useState } from "react";

export default function FormularioPedido() {
  const [prato, setPrato] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMensagem("");
    setErro("");

    try {
      const resposta = await fetch("http://localhost:3001/pedidos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prato }),
      });

      const data = await resposta.json();

      if (!resposta.ok) {
        setErro(data.erro);
        return;
      }

      setMensagem("Pedido enviado com sucesso!");
      setPrato("");
    } catch {
      setErro("Erro ao conectar com o servidor.");
    }
  }

  return (
    <section className="card rounded-2xl p-8">
      <h2 className="text-3xl font-bold gold mb-6">Fazer Pedido</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={prato}
          onChange={(e) => setPrato(e.target.value)}
          placeholder="Digite o prato"
          className="input-dark w-full px-4 py-3 rounded-xl"
        />

        <button className="btn-gold w-full py-3 rounded-xl font-semibold">
          Enviar Pedido
        </button>
      </form>

      {mensagem && <p className="text-green-400 mt-4">{mensagem}</p>}
      {erro && <p className="text-red-400 mt-4">{erro}</p>}
    </section>
  );
}