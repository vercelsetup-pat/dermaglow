
<script lang="ts">
    import type { Product } from '#lib/types.ts';
    import { PlusOutline } from 'flowbite-svelte-icons';

    type CardProduct = Pick<Product, 'id' | 'name' | 'price' | 'imageUrl'>;

    let { product }: { product: CardProduct } = $props();

    // Connect to your cart functionality later.
    function addToCart() {
        // TODO: Add product to cart
    }
</script>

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
            onclick={addToCart}
            aria-label={`Add ${product.name} to cart`}
            title="Add to cart"
            class="add-button"
        >
            <PlusOutline class="w-5 h-5" />
        </button>
    </div>

    <div class="product-info">
        <h3 class="product-name">{product.name}</h3>
        <p class="product-price">${Number(product.price).toFixed(2)}</p>
    </div>
</article>

<style>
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
    }

    @media (prefers-reduced-motion: reduce) {
        .product-image,
        .add-button {
            transition: none;
        }
    }
</style>
