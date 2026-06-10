type Produto = {
    id: number;
    nome: string;
    preco: number;
    em_estoque: boolean;
};

const carrinho: Produto[] = [
    {
        id: 1,
        nome: "Mouse",
        preco: 150,
        em_estoque: true
    },
    {
        id: 2,
        nome: "Teclado",
        preco: 320,
        em_estoque: true
    },
    {
        id: 3,
        nome: "Monitor",
        preco: 1800,
        em_estoque: false
    },
    {
        id: 4,
        nome: "Fone",
        preco: 250,
        em_estoque: true
    }
];

function calcularTotalCarrinho(produtos: Produto[]): number {
    let total = 0;

    for (const produto of produtos) {
        if (produto.em_estoque) {
            total += produto.preco;
        }
    }

    return total;
}

function aplicarDesconto(total: number, porcentagem: number): number {
    const desconto = total * (porcentagem / 100);
    return total - desconto;
}

const total = calcularTotalCarrinho(carrinho);

console.log("Total do carrinho: R$", total);

const totalComDesconto = aplicarDesconto(total, 10);

console.log("Total com desconto de 10%: R$", totalComDesconto);