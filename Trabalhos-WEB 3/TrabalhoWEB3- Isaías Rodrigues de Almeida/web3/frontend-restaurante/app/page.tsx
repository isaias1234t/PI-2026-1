import FormularioPedido from "./components/FormularioPedido";

// Função principal, assíncrona pois recebe dados da API
export default async function Home() {
  // Busca cardápio da API Express
  const resposta = await fetch("http://localhost:3001/menu", {
    cache: "no-store",
  });

  // Guarda o cardápio retornado
  const cardapio: { item: string; preco: number }[] = await resposta.json();

  return (
    <main className="min-h-screen px-6 py-10 max-w-6xl mx-auto">
      {/* Hero */}
      <header className="text-center mb-14">
        <h1 className="text-6xl font-bold gold mb-4">Restaurante DSM</h1>
        <p className="text-zinc-300 text-lg">
          No restaurante do Isaías, fica ainda melhor.
        </p>
      </header>

      {/* Grid principal */}
      <div className="grid md:grid-cols-2 gap-8 mb-14">
        {/* Formulário */}
        <FormularioPedido />

        {/* Cardápio */}
        <section className="card rounded-2xl p-8">
          <h2 className="text-3xl font-bold gold mb-6">
            Cardápio Disponível
          </h2>

          <div className="space-y-4">
            {cardapio.map((prato, index) => (
              <div
                key={index}
                className="flex justify-between border-b border-zinc-700 pb-3"
              >
                <span>{prato.item}</span>

                <span className="gold font-semibold">
                  R$ {prato.preco.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Botão pedidos */}
      <div className="text-center">
        <a
          href="/pedidos"
          className="btn-gold px-6 py-3 rounded-xl font-semibold inline-block"
        >
          Ver Pedidos em Andamento
        </a>
      </div>
    </main>
  );
}