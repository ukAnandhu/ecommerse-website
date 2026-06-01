import ProductItem from "@/components/product/ProductItem";
import api from "@/lib/api";
import { Product } from "@/types/product";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  try {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    if (!response.ok) {
      throw new Error("Product not found");
    }
    const data = await response.json();

    const product: Product = {
      ...data,
      id: String(data.id),
      image: data.thumbnail,
      sizes: ["S", "M", "L", "XL", "XXL"], // Mock sizes for compatibility
    };

    return (
      <ProductItem product={product} />
    );
  } catch (error) {
    return (
      <div className="flex justify-center items-center h-[50vh] text-red-500">
        Product not found or error loading data.
      </div>
    );
  }
}
