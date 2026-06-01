"use client"
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Product } from "@/types/product";

interface Props {
  product: Product;
}

export default function RelatedProducts({ product }: Props) {
  const { data: relatedProducts, isLoading } = useQuery({
    queryKey: ["related-products", product.category],
    queryFn: async () => {
      const response = await api.get<{ products: any[] }>(`/products/category/${product.category}?limit=5`);
      return response.data.products
        .filter((p: any) => String(p.id) !== String(product.id))
        .map((p: any) => ({
          ...p,
          id: String(p.id),
          image: p.thumbnail,
          sizes: ["S", "M", "L", "XL", "XXL"],
        })) as Product[];
    },
    enabled: !!product.category,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!relatedProducts || relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="w-full py-16 px-4 border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center gap-4 mb-12">
          <h2 className="text-gray-700 text-xl md:text-2xl font-medium tracking-wide">
            RELATED PRODUCTS
          </h2>
          <div className="w-16 h-[1px] bg-gray-400"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {relatedProducts.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="overflow-hidden bg-[#F5F5F5] aspect-[3/4] relative">
                <Link href={`/products/${item.id}`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
              </div>
              <div className="pt-3">
                <h3 className="text-sm text-gray-700 truncate">{item.title}</h3>
                <p className="text-sm font-semibold text-gray-900 mt-1">${item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}