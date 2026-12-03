export function formatPrice(price: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(price);
}

// 카드와 상세: formatPrice(product.price)
// 카트 소계: formatPrice(가격 * 수량)
// 카트 합계: formatPrice(total)