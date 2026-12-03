import type { Product } from '../data/products';
// import { supabase } from '../lib/supabase';

export const PRODUCTS_URL =
    'https://dummyjson.com/products/category/' + 'smartphones?limit=6';

export async function fetchProducts(
    signal: AbortSignal
): Promise<Product[]> {
    const response = await fetch(PRODUCTS_URL, { signal });
    if (!response.ok) {
        throw new Error('Failed to fetch products');
    }
    const data: ProductsResponse = await response.json();
    
    // API 상품 데이터를 기존 Product 타입으로 변환
    return data.products.map((item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        imageUrl: item.thumnail,
        description: item.description,
        inStock: item.stock > 0,
    }));
}

type ApiProduct = {
    id: number;
    title: string;
    price: number;
    thumnail: string;
    description: string;
    stock: number;
};

type ProductsResponse = {
    products: ApiProduct[];
};