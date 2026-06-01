import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Product } from "@/types/product";

interface ProductsResponse {
    products: any[];
    total: number;
    skip: number;
    limit: number;
}

export const useProducts = (limit: number = 30, categories: string[] = []) => {
    return useQuery({
        queryKey: ["products", limit, categories],
        queryFn: async () => {
            if (categories.length > 0) {
                // Fetch products for all selected categories
                const promises = categories.map(category => 
                    api.get<ProductsResponse>(`/products/category/${category}?limit=${limit}`)
                );
                const responses = await Promise.all(promises);
                
                // Combine and deduplicate products
                const allProducts = responses.flatMap(r => r.data.products);
                const uniqueProductsMap = new Map();
                allProducts.forEach(p => uniqueProductsMap.set(p.id, p));
                const uniqueProducts = Array.from(uniqueProductsMap.values());
                
                return uniqueProducts.map((p: any) => ({
                    ...p,
                    id: String(p.id),
                    image: p.thumbnail,
                    sizes: ["S", "M", "L", "XL", "XXL"],
                })) as Product[];
            }

            // Default fetch if no categories selected
            const response = await api.get<ProductsResponse>(`/products?limit=${limit}`);
            return response.data.products.map((p: any) => ({
                ...p,
                id: String(p.id),
                image: p.thumbnail, // Map thumbnail to image for ProductCard
                sizes: ["S", "M", "L", "XL", "XXL"], // Mock sizes for compatibility
            })) as Product[];
        },
    });
};
