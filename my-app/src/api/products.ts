import type { Product } from '../data/products';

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
    // 다음 step의 return을 아래에 작성
}

type ApiProduct = {
    id: number;
    title: string;
    price: number;
    thumgnail: string;
    description: string;
    stock: number;
};

type ProductsResponse = {
    products: ApiProduct[];
};