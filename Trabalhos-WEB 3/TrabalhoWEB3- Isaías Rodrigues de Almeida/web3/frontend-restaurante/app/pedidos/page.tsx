"use client";

import { useEffect, useState } from "react";

interface Pedido {
  id: string;
  prato: string;
  status: string;
}

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  async function carregar() {
    const res = await fetch("http://localhost:3001/pedidos");
    const data = await res.json();

    // mostra apenas pedidos preparando
    const pedidosAndamento = data.filter(
      (pedido: Pedido) => pedido.status === "preparando"
    );

    setPedidos(pedidosAndamento);
  }

  async function excluir(id: string) {
    await fetch(`http://localhost:3001/pedidos/${id}`, {
      method: "DELETE",
    });

    carregar();
  }

  async function marcarPronto(id: string) {
    await fetch(`http://localhost:3001/pedidos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        status: "pronto",
      }),
    });

    carregar();
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <main className="min-h-screen max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-5xl font-bold gold text-center mb-10">
        Pedidos em Andamento
      </h1>

      {pedidos.length === 0 ? (
        <p className="text-center text-zinc-400 text-lg">
          Nenhum pedido em preparo. O chef está entediado sem trabalhar.
        </p>
      ) : (
        <div className="grid gap-5">
          {pedidos.map((pedido) => (
            <div
              key={pedido.id}
              className="card p-6 rounded-2xl flex justify-between items-center"
            >
              <div>
                <p className="text-xl font-semibold">{pedido.prato}</p>
                <p className="text-yellow-400 font-medium">
                  Status: {pedido.status}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => marcarPronto(pedido.id)}
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl font-semibold"
                >
                  Pronto
                </button>

                <button
                  onClick={() => excluir(pedido.id)}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl font-semibold"
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-10">
        <a href="/" className="btn-gold px-6 py-3 rounded-xl font-semibold">
          Voltar ao Início
        </a>
      </div>
    </main>
  );
}