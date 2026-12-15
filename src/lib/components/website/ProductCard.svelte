<script lang="ts">
    import type { Product } from '#lib/types.ts';
    import { PlusOutline, CloseOutline } from 'flowbite-svelte-icons';
    import { addToCart } from './cart.svelte.ts';

    type CardProduct = Pick<
        Product,
        'id' | 'name' | 'price' | 'imageUrl' | 'description'
    >;

    let { product }: { product: CardProduct } = $props();

    let isModalOpen = $state(false);
    let quantity = $state(1);

    const formattedPrice = $derived(Number(product.price).toFixed(2));

    const totalPrice = $derived(
        (Number(product.price) * quantity).toFixed(2)
    );

    function openModal() {
        quantity = 1;
        isModalOpen = true;
    }

    function closeModal() {
        isModalOpen = false;
    }

    function decreaseQuantity() {
        if (quantity > 1) {
            quantity--;
        }
    }

    function increaseQuantity() {
        quantity++;
    }

    function handleAddToCart() {
        addToCart(
            {
                id: product.id,
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl
            },
            quantity
        );

        console.log(`${product.name} added to cart`);

        closeModal();
    }
</script>

<!-- Product Card -->
<article class="product-card group flex flex-col">
    <div class="image-container relative">
        {#if product.imageUrl}
            <img
                src={product.imageUrl}
                alt={product.name}
                loading="lazy"
                class="product-image"
            />
        {:else}
            <div class="flex h-full items-center justify-center text-sm text-gray-400">
                No image available
            </div>
        {/if}

        <button
            type="button"
            onclick={openModal}
            aria-label={`View ${product.name}`}
            title="View product"
            class="add-button"
        >
            <PlusOutline class="w-5 h-5" />
        </button>
    </div>

    <div class="product-info">
        <h3 class="product-name">{product.name}</h3>
        <p class="product-price">${formattedPrice}</p>
    </div>
</article>

<!-- Product Details Modal -->
{#if isModalOpen}
    <div
        class="modal-overlay"
        role="presentation"
        onclick={(event) => {
            if (event.target === event.currentTarget) {
                closeModal();
            }
        }}
    >
        <!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
        <section
            class="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-product-name"
        >
            <!-- Close Button -->
            <button
                type="button"
                class="close-button"
                onclick={closeModal}
                aria-label="Close modal"
            >
                <CloseOutline class="w-5 h-5" />
            </button>

            <div class="modal-content">
                <!-- Product Image -->
                <div class="modal-image-container">
                    {#if product.imageUrl}
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            class="modal-image"
                        />
                    {:else}
                        <div class="no-image">
                            No image available
                        </div>
                    {/if}
                </div>

                <!-- Product Information -->
                <div class="modal-details">
                    <span class="product-label">
                        PRODUCT DETAILS
                    </span>

                    <h2
                        id="modal-product-name"
                        class="modal-product-name"
                    >
                        {product.name}
                    </h2>

                    <p class="modal-price">
                        ${formattedPrice}
                    </p>

                    <div class="modal-divider"></div>

                    <p class="modal-description">
                        {product.description || 'No description available for this product.'}
                    </p>

                    <!-- Quantity Selector -->
                    <div class="quantity-section">
                        <span class="quantity-label">
                            Quantity
                        </span>

                        <div class="quantity-control">
                            <button
                                type="button"
                                onclick={decreaseQuantity}
                                disabled={quantity <= 1}
                                aria-label="Decrease quantity"
                            >
                                −
                            </button>

                            <span>{quantity}</span>

                            <button
                                type="button"
                                onclick={increaseQuantity}
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <!-- Total Price -->
                    <div class="modal-total">
                        <span>Total</span>

                        <strong>
                            ${totalPrice}
                        </strong>
                    </div>

                    <!-- Add to Cart -->
                    <button
                        type="button"
                        class="cart-button"
                        onclick={handleAddToCart}
                    >
                        <PlusOutline class="w-5 h-5" />
                        Add to Cart
                    </button>
                </div>
            </div>
        </section>
    </div>
{/if}

<style>
    /* ==============================
       PRODUCT CARD
    ============================== */

    .product-card {
        min-width: 0;
    }

    .image-container {
        width: 100%;
        aspect-ratio: 1 / 1;
        padding: 16px;
        box-sizing: border-box;
        overflow: hidden;
        border-radius: 14px;
        background: #f7f8f8;
    }

    .product-image {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: contain;
        transition: transform 500ms ease;
    }

    .product-card:hover .product-image {
        transform: scale(1.055);
    }

    .add-button {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid #e5e7eb;
        border-radius: 50%;
        background: #fff;
        color: #0278bd;
        cursor: pointer;
        transition: all 250ms ease;
    }

    .add-button:hover {
        background: #0278bd;
        border-color: #0278bd;
        color: #fff;
        transform: scale(1.06);
    }

    .product-info {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding-top: 15px;
    }

    .product-name {
        margin: 0;
        color: #202020;
        font-size: 14px;
        font-weight: 600;
        line-height: 1.5;
        min-width: 0;
    }

    .product-price {
        margin: 0;
        flex-shrink: 0;
        color: #0278bd;
        font-size: 14px;
        font-weight: 600;
        white-space: nowrap;
    }

    /* ==============================
       MODAL OVERLAY
    ============================== */

    .modal-overlay {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: rgba(20, 29, 38, 0.58);
        backdrop-filter: blur(5px);
        animation: fade-in 250ms ease;
    }

    /* ==============================
       MODAL CONTAINER
    ============================== */

    .product-modal {
        position: relative;
        width: 100%;
        max-width: 850px;
        max-height: 90vh;
        overflow-y: auto;
        background: #fff;
        border-radius: 18px;
        box-shadow: 0 25px 80px rgba(0, 0, 0, 0.18);
        animation: modal-in 300ms ease;
    }

    .close-button {
        position: absolute;
        top: 16px;
        right: 16px;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border: none;
        border-radius: 50%;
        background: #f1f3f5;
        color: #333;
        cursor: pointer;
        transition: all 200ms ease;
    }

    .close-button:hover {
        background: #e5e7eb;
        transform: rotate(90deg);
    }

    /* ==============================
       MODAL CONTENT
    ============================== */

    .modal-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 35px;
        padding: 35px;
    }

    /* Product Image */

    .modal-image-container {
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 0;
        min-height: 350px;
        padding: 25px;
        border-radius: 14px;
        background: #f7f8f8;
    }

    .modal-image {
        display: block;
        width: 100%;
        height: 100%;
        max-height: 420px;
        object-fit: contain;
    }

    .no-image {
        color: #9ca3af;
        font-size: 14px;
    }

    /* Product Details */

    .modal-details {
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 15px 0;
    }

    .product-label {
        color: #0278bd;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 2px;
    }

    .modal-product-name {
        margin: 12px 0 8px;
        color: #202020;
        font-size: 27px;
        font-weight: 700;
        line-height: 1.3;
    }

    .modal-price {
        margin: 0;
        color: #0278bd;
        font-size: 23px;
        font-weight: 700;
    }

    .modal-divider {
        width: 100%;
        height: 1px;
        margin: 22px 0;
        background: #e9ecef;
    }

    .modal-description {
        margin: 0;
        color: #737373;
        font-size: 14px;
        line-height: 1.8;
    }

    /* ==============================
       QUANTITY SELECTOR
    ============================== */

    .quantity-section {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 28px;
    }

    .quantity-label {
        color: #333;
        font-size: 14px;
        font-weight: 600;
    }

    .quantity-control {
        display: flex;
        align-items: center;
        gap: 20px;
        padding: 6px 10px;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
    }

    .quantity-control button {
        width: 25px;
        height: 25px;
        border: none;
        background: transparent;
        color: #0278bd;
        font-size: 20px;
        cursor: pointer;
    }

    .quantity-control button:disabled {
        color: #c5c5c5;
        cursor: not-allowed;
    }

    .quantity-control span {
        min-width: 18px;
        text-align: center;
        color: #202020;
        font-size: 14px;
        font-weight: 600;
    }

    /* ==============================
       TOTAL PRICE
    ============================== */

    .modal-total {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 24px;
        padding-top: 18px;
        border-top: 1px solid #e9ecef;
        color: #333;
        font-size: 14px;
    }

    .modal-total strong {
        color: #0278bd;
        font-size: 19px;
    }

    /* ==============================
       ADD TO CART BUTTON
    ============================== */

    .cart-button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: 100%;
        margin-top: 22px;
        padding: 15px;
        border: none;
        border-radius: 9px;
        background: #0278bd;
        color: #fff;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: all 250ms ease;
    }

    .cart-button:hover {
        background: #005f98;
        transform: translateY(-2px);
        box-shadow: 0 6px 18px rgba(2, 120, 189, 0.2);
    }

    /* ==============================
       ANIMATIONS
    ============================== */

    @keyframes fade-in {
        from {
            opacity: 0;
        }

        to {
            opacity: 1;
        }
    }

    @keyframes modal-in {
        from {
            opacity: 0;
            transform: translateY(15px) scale(0.98);
        }

        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }

    /* ==============================
       RESPONSIVE DESIGN
    ============================== */

    @media (max-width: 640px) {
        .image-container {
            padding: 12px;
            border-radius: 11px;
        }

        .add-button {
            top: 9px;
            right: 9px;
            width: 32px;
            height: 32px;
        }

        .product-info {
            gap: 6px;
            padding-top: 12px;
        }

        .product-name,
        .product-price {
            font-size: 13px;
        }

        .modal-overlay {
            padding: 12px;
        }

        .product-modal {
            max-height: 92vh;
            border-radius: 14px;
        }

        .modal-content {
            grid-template-columns: 1fr;
            gap: 20px;
            padding: 18px;
            padding-top: 55px;
        }

        .modal-image-container {
            min-height: 220px;
            max-height: 280px;
            padding: 15px;
        }

        .modal-image {
            max-height: 250px;
        }

        .modal-details {
            padding: 5px 0;
        }

        .modal-product-name {
            font-size: 22px;
        }

        .modal-price {
            font-size: 20px;
        }

        .modal-divider {
            margin: 15px 0;
        }
    }

    /* Reduced Motion */

    @media (prefers-reduced-motion: reduce) {
        .product-image,
        .add-button,
        .close-button,
        .cart-button {
            transition: none;
        }

        .modal-overlay,
        .product-modal {
            animation: none;
        }
    }
</style>
