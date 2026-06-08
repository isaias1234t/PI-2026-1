import { ProductCard } from "./ProductCard";

export const ProductCarousel = ({ products }: any) => {
  return (
    <div className="overflow-x-auto">
      <div className="flex gap-4 pb-4">
        {products.map((p: any) => (
          <ProductCard
            key={p.id}
            name={p.name}
            market={p.supermarketName}
            price={p.price}
            imageUrl={p.imageUrl}
            product={p}
          />
        ))}
      </div>
    </div>
  );
};
