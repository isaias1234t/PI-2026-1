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
    <main className="min-h-screen px-10 py-12 max-w-7xl mx-auto">
  {/* Hero */}
  <header className="text-left mb-16">
    <h1 className="text-7xl font-bold gold mb-6">
      Restaurante Do Reis
    </h1>

    <p className="text-zinc-100 text-xl">
      Dedicação e qualidade em cada prato.
    </p>
  </header>

  {/* Grid principal */}
  <div className="grid md:grid-cols-2 gap-12 mb-16">
    
    {/* Lado esquerdo (form + botão) */}
    <div className="flex flex-col gap-6">
      
      {/* Formulário maior */}
      <div className="scale-110">
        <FormularioPedido />
      </div>

      {/* Botão abaixo do formulário */}
      <a
        href="/pedidos"
        className="btn-gold px-10 py-5 rounded-xl font-semibold text-lg text-center"
      >
        Ver Pedidos
      </a>
    </div>

    {/* Cardápio */}
    <section className="rounded-2xl p-10 min-h-[600px] border border-white/10 bg-white/5 backdrop-blur-sm">
      <h2 className="text-4xl font-bold gold mb-8">
        Cardápio Disponível
      </h2>

      <div className="space-y-6 text-lg">
        {cardapio.map((prato, index) => (
          <div
            key={index}
            className="flex justify-between border-b border-zinc-200 pb-4"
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
</main>
  );
}