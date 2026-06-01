"use client"
import { useProducts } from "@/hooks/useProducts";
import FilterSidebar from "./FilterSidebar";
import ProductCard from "./ProductCard";
import { useFilterStore } from "@/store/filterStore";

export default function CollectionsPage() {
  const { selectedCategory, selectedType, sortOption } = useFilterStore();
  const sortOptions = useFilterStore((state) => state.sortOption);
  const setSortOption = useFilterStore((state) => state.setSortOption);

  const { data: products, isLoading, isError } = useProducts(20, selectedCategory);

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

  let filteredProducts = (products || []).filter((product) => {
    const categoryMatch =
      selectedCategory.length === 0 ||
      selectedCategory.some(cat => product.category.toLowerCase() === cat.toLowerCase());

    const typeMatch =
      selectedType.length === 0 ||
      selectedType.some(type => product.category.toLowerCase().includes(type.toLowerCase()));

    return categoryMatch && typeMatch;
  });

  if (sortOption === "low-high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortOption === "high-low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      <div className="flex flex-col md:flex-row gap-8">

        {/* Sidebar */}
        <FilterSidebar />

        {/* Right Content */}
        <div className="flex-1">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">

            <div className="flex items-center gap-3">
              <h1 className="text-xl font-semibold">
                ALL COLLECTIONS
              </h1>

              <div className="w-12 h-[2px] bg-black"></div>
            </div>

            <select value={sortOptions}
              onChange={(e) =>
                setSortOption(e.target.value as "low-high" | "high-low")
              } className="border px-3 py-2 text-sm">
              <option value="">Sort by: Relevant</option>
              <option value="low-high">Sort by: Price Low to High</option>
              <option value="high-low">Sort by: Price High to Low</option>
            </select>

          </div>

          {/* Product Grid */}
          <div className="
            grid 
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-4
            gap-6
          ">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
