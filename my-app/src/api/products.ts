import type { Product } from '../data/products';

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