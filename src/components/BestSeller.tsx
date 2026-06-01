"use client"
import ProductCard from "./ProductCard";
import { useProducts } from "@/hooks/useProducts";

export default function BestSeller() {
  const { data: products, isLoading, isError } = useProducts(5);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-20 text-red-500">
        Error loading products. Please try again later.
      </div>
    );
  }

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">

      {/* Heading */}
      <div className="text-center mb-12">

        {/* Title with line */}
        <div className="flex items-center justify-center gap-3 mb-4">

          <h2 className="text-[28px] tracking-wide font-medium text-gray-700">
            BEST SELLER
          </h2>

          <div className="w-10 h-[2px] bg-gray-400"></div>

        </div>

        {/* Subtitle */}
        <p className="text-gray-500 text-[15px]">
          Discover our most popular products, highly rated by our community.
        </p>

      </div>


      {/* Products Grid */}
      <div className="
        grid
        grid-cols-2
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-5
        gap-x-6
        gap-y-10
      ">

        {products?.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
          />
        ))}

      </div>

    </section>
  );
}