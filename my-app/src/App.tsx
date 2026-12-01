import "./App.css";
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import { products } from './data/products';
import { useState } from 'react';
import type { CartItem } from './types/cart';
import type { Product } from './data/products';
import NotFound from "./pages/NotFound";
import { Routes, Route, useNavigate } from 'react-router';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';


export default function App() {
    const [searchTerm, setSearchTerm] = useState('');

    const navigate = useNavigate();

    // 검색어를 저장하고 상품 목록 페이지로 이동
    function handleSearch(keyword: string){
        setSearchTerm (keyword);
        navigate('/');
    }

    const [cart, setCart] = useState<CartItem[]>([]); // [] <- 처음에는 장바구니 비어 있음

    function handleAddToCart(product: Product) {
        if (!product.inStock) return;

        setCart((prev) => {
            const existingItem = prev.find(
                (item) => item.product.id === product.id
            );

            if (existingItem) {
                return prev.map((item) =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prev, { product, quantity: 1 }];
        });
    }

    const cartTotal = cart.reduce(
        (sum, item) =>
            sum + item.product.price * item.quantity,
        0
    );

    return (
        <>
            <Header
                onSearch={setSearchTerm}
                cart={cart}
                cartCount={cartCount}
                cartTotal={cartTotal}
            />

            <Routes>
                <Route path="/"element={
                    <ProductList
                        searchTerm={searhTerm}
                        onAddToCart={handleAddToCart}
                    />
                } />

                <Route path="/products/:productId" element={
                    <ProductDetail
                        onAddToCart={handleAddToCart}
                    />
                } />

                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );

}