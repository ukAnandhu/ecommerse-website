export interface Product {
    id: string;
    title: string;
    price: number;
    description?: string;
    category: string;
    image: string; // We'll map thumbnail to image for compatibility
    thumbnail?: string;
    images?: string[];
    rating?: number;
    stock?: number;
    brand?: string;
    discountPercentage?: number;
    sizes: string[];
    type?: string;
}
