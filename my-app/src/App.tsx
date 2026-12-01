import "./App.css";
import Header from './components/Header';
import type { CartItem } from './types/cart';
import type { Product } from './data/products';
import NotFound from "./pages/NotFound";
import { Routes, Route, useNavigate } from 'react-router';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import { useEffect, useState } from 'react';
import { fetchProducts } from './data/products';


export default function App() {
    const [searchTerm, setSearchTerm] = useState('');

    // Step 24: APT에서 가져올 상품 목록과 요청 상태 관리
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);
    const [retryKey, setRetryKey] = useState(0);

    // Step 25A: API 요청과 정리 함수
    useEffect(() => {
        const controller = new AbortController();

        // Step 25B: async LoadProducts 함수 작성
        async function loadProducts() {
            setIsLoading(true);
            setError(null);

            try {
                const data = await fetchProducts(controller.signal);

                if (!controller.signal.aborted) {
                    setProducts(data);
                }
            } catch {
                if (!controller.signal.aborted) {
                    setError('Failed to load products.');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        loadProducts();

        return () => controller.abort();
    }, [retryKey]);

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

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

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

            {/* API 요청 상태에 따라 로딩, 오류 또는 상품 페이지 표시 */}
            {isLoading ? (
                <main className="page" role="status">
                    Loading products...
                </main>
            ) : error  ? (
                <main className="page" role="alert">
                    <p>{error}</p>
                    <button
                        type="button"
                        className="retry-button"
                        onClick={() => setRetryKey((prev) => prev + 1)}
                    >
                        Try Again

                    </button>
                </main>
            ) : (
                <Routes>
                    <Route path="/" element={
                        <ProductList
                            products={products}
                            searchTerm={searchTerm}
                            onAddToCart={handleAddToCart}
                        />
                    } />

                    <Route path="/products/:productId" element={
                        <ProductDetail
                            products={products}
                            onAddToCart={handleAddToCart}
                        />
                    } />

                    <Route path="*" element={<NotFound />} />
                </Routes>
            )}
        </>
    );
}