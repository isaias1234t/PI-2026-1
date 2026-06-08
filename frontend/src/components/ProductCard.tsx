import { ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

type Props = {
  name: string;
  market: string;
  price: number;
  imageUrl?: string;
  product?: any;
};

export const ProductCard = ({ name, market, price, imageUrl, product }: Props) => {
  const { addItem } = useContext(CartContext);

  const handleAdd = () => {
    if (product) addItem(product);
  };

  return (
    <div className="min-w-[220px] bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col hover:shadow-md transition">
      <img
        src={imageUrl || "https://placehold.co/400x300?text=Produto"}
        alt={name}
        className="w-full h-36 object-cover rounded-lg"
      />
      <span className="text-xs text-slate-400 font-bold uppercase mt-2">{market}</span>
      <h3 className="font-bold text-slate-800 mt-1 text-sm flex-1 leading-snug">{name}</h3>
      <div className="flex justify-between items-center mt-3">
        <span className="text-xl font-black text-primary">R$ {Number(price).toFixed(2)}</span>
        <button
          onClick={handleAdd}
          className="bg-primary hover:bg-green-600 text-white p-2 rounded-lg transition"
          title="Adicionar ao carrinho"
        >
          <ShoppingCart size={16} />
        </button>
      </div>
    </div>
  );
};
