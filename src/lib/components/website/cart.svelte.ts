
export interface CartItem {
    productId: string;
    name: string;
    price: number;
    imageUrl: string | null;
    quantity: number;
    lineTotal: number;
}

export const cartItems = $state<CartItem[]>([]);

// Total number of products (including quantities)
export function getCartCount(): number {
    return cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );
}

// Cart subtotal
export function getCartTotal(): number {
    return cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}

// Add product to cart
export function addToCart(product: {
    id: string;
    name: string;
    price: number | string;
    imageUrl: string | null;
}, quantity: number = 1): void {
    const existingItem = cartItems.find(
        (item) => item.productId === product.id
    );

    if (existingItem) {
        existingItem.quantity += quantity;
        existingItem.lineTotal =
            existingItem.price * existingItem.quantity;
        return;
    }

    const price = Number(product.price);

    cartItems.push({
        productId: product.id,
        name: product.name,
        price,
        imageUrl: product.imageUrl,
        quantity,
        lineTotal: price * quantity
    });
}

// Remove product
export function removeFromCart(productId: string): void {
    const index = cartItems.findIndex(
        (item) => item.productId === productId
    );

    if (index !== -1) {
        cartItems.splice(index, 1);
    }
}

// Update quantity
export function updateCartQuantity(
    productId: string,
    quantity: number
): void {
    const item = cartItems.find(
        (item) => item.productId === productId
    );

    if (!item) return;

    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    item.quantity = quantity;
    item.lineTotal = item.price * quantity;
}

// Clear cart
export function clearCart(): void {
    cartItems.splice(0, cartItems.length);
}
