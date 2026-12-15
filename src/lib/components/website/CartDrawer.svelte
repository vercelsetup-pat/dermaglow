
<script lang="ts">
    import { fly } from 'svelte/transition';
    import {
        cartItems,
        updateCartQuantity,
        removeFromCart,
        getCartTotal
    } from './cart.svelte.ts';

    type Props = {
        open?: boolean;
    };

    let { open = $bindable(false) }: Props = $props();

    const total = $derived(getCartTotal());

    function closeDrawer() {
        open = false;
    }

    function handleCheckout() {
        console.log('Checkout cart:', {
            items: cartItems.map((item) => ({ ...item })),
            total: getCartTotal()
        });
    }
</script>

<svelte:window
    onkeydown={(event) => {
        if (event.key === 'Escape') closeDrawer();
    }}
/>

{#if open}
    <div
        class="cart-overlay"
        role="presentation"
        onclick={closeDrawer}
        transition:fly={{ duration: 200, opacity: 0 }}
    ></div>

    <!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
    <aside
        class="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        transition:fly={{ x: 420, duration: 300 }}
    >
        <div class="cart-header">
            <div>
                <h2>Shopping Cart</h2>
                <p>{cartItems.length} different products</p>
            </div>

            <button
                class="close-button"
                onclick={closeDrawer}
                aria-label="Close shopping cart"
            >
                &times;
            </button>
        </div>

        <div class="cart-content">
            {#if cartItems.length === 0}
                <div class="empty-cart">
                    <div class="empty-icon">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path
                                d="M4 8h16l-1.5 12h-13L4 8Z"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linejoin="round"
                            />
                            <path
                                d="M9 9V6a3 3 0 0 1 6 0v3"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                            />
                        </svg>
                    </div>

                    <h3>Your cart is empty</h3>
                    <p>Discover our products and add your favorites.</p>

                    <button class="continue-button" onclick={closeDrawer}>
                        Continue Shopping
                    </button>
                </div>
            {:else}
                <div class="cart-items">
                    {#each cartItems as item (item.productId)}
                        <article class="cart-item">
                            <div class="product-image">
                                {#if item.imageUrl}
                                    <img src={item.imageUrl} alt={item.name} />
                                {:else}
                                    <span>No image</span>
                                {/if}
                            </div>

                            <div class="product-details">
                                <h3>{item.name}</h3>
                                <p class="product-price">
                                    ${item.price.toFixed(2)}
                                </p>

                                <div class="item-actions">
                                    <div class="quantity-control">
                                        <button
                                            onclick={() =>
                                                updateCartQuantity(
                                                    item.productId,
                                                    item.quantity - 1
                                                )}
                                            aria-label="Decrease quantity"
                                        >
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onclick={() =>
                                                updateCartQuantity(
                                                    item.productId,
                                                    item.quantity + 1
                                                )}
                                            aria-label="Increase quantity"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        class="remove-button"
                                        onclick={() =>
                                            removeFromCart(item.productId)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>

                            <div class="line-total">
                                ${item.lineTotal.toFixed(2)}
                            </div>
                        </article>
                    {/each}
                </div>
            {/if}
        </div>

        {#if cartItems.length > 0}
            <div class="cart-footer">
                <div class="subtotal">
                    <span>Subtotal</span>
                    <strong>${total.toFixed(2)}</strong>
                </div>

                <p class="shipping-note">
                    Shipping and taxes calculated at checkout.
                </p>

                <button class="checkout-button" onclick={handleCheckout}>
                    Proceed to Checkout
                </button>

                <button class="continue-link" onclick={closeDrawer}>
                    Continue Shopping
                </button>
            </div>
        {/if}
    </aside>
{/if}

<style>
    .cart-overlay {
        position: fixed;
        inset: 0;
        z-index: 1100;
        background: rgba(20, 35, 48, 0.42);
        backdrop-filter: blur(2px);
    }

    .cart-drawer {
        position: fixed;
        top: 0;
        right: 0;
        z-index: 1101;

        width: min(450px, 100%);
        height: 100dvh;

        display: flex;
        flex-direction: column;

        background: #ffffff;
        box-shadow: -12px 0 40px rgba(0, 0, 0, 0.12);
        font-family: var(--font-sans, 'Inter', sans-serif);
    }

    .cart-header {
        min-height: 85px;
        padding: 20px 25px;

        display: flex;
        align-items: center;
        justify-content: space-between;

        border-bottom: 1px solid #edf0f2;
    }

    .cart-header h2 {
        margin: 0;
        font-size: 19px;
        font-weight: 650;
        color: #343a40;
    }

    .cart-header p {
        margin: 5px 0 0;
        font-size: 12px;
        color: #87939b;
    }

    .close-button {
        width: 35px;
        height: 35px;
        border: none;
        border-radius: 50%;
        background: #f5f7f8;
        color: #52616b;
        font-size: 25px;
        cursor: pointer;
    }

    .cart-content {
        flex: 1;
        overflow-y: auto;
        padding: 22px 25px;
    }

    .empty-cart {
        min-height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        padding: 25px;
    }

    .empty-icon {
        width: 65px;
        height: 65px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        background: #f3f8f4;
        color: #29b24a;
    }

    .empty-icon svg {
        width: 30px;
        height: 30px;
    }

    .empty-cart h3 {
        margin: 20px 0 8px;
        color: #343a40;
        font-size: 18px;
    }

    .empty-cart p {
        color: #87939b;
        font-size: 13px;
    }

    .continue-button {
        margin-top: 15px;
        padding: 12px 22px;
        background: #29b24a;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
    }

    .cart-items {
        display: flex;
        flex-direction: column;
    }

    .cart-item {
        display: grid;
        grid-template-columns: 82px minmax(0, 1fr) auto;
        gap: 14px;
        padding: 18px 0;
        border-bottom: 1px solid #edf0f2;
    }

    .product-image {
        width: 82px;
        height: 95px;
        display: grid;
        place-items: center;
        overflow: hidden;
        border-radius: 6px;
        background: #f7f5f3;
        color: #87939b;
        font-size: 11px;
    }

    .product-image img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }

    .product-details {
        min-width: 0;
    }

    .product-details h3 {
        margin: 2px 0 7px;
        color: #343a40;
        font-size: 13px;
        font-weight: 600;
        line-height: 1.5;
    }

    .product-price {
        margin: 0;
        color: #0278bd;
        font-size: 13px;
        font-weight: 600;
    }

    .item-actions {
        margin-top: 13px;
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
    }

    .quantity-control {
        height: 29px;
        display: flex;
        align-items: center;
        border: 1px solid #e6eaed;
        border-radius: 4px;
    }

    .quantity-control button {
        width: 27px;
        height: 27px;
        border: none;
        background: transparent;
        color: #343a40;
        cursor: pointer;
    }

    .quantity-control span {
        min-width: 22px;
        text-align: center;
        font-size: 12px;
    }

    .remove-button {
        border: none;
        background: transparent;
        color: #a1a9ae;
        font-size: 11px;
        cursor: pointer;
        text-decoration: underline;
    }

    .line-total {
        padding-top: 3px;
        white-space: nowrap;
        color: #343a40;
        font-size: 12px;
        font-weight: 600;
    }

    .cart-footer {
        padding: 22px 25px;
        border-top: 1px solid #edf0f2;
        background: #ffffff;
    }

    .subtotal {
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #343a40;
        font-size: 15px;
    }

    .subtotal strong {
        font-size: 19px;
        font-weight: 700;
    }

    .shipping-note {
        margin: 9px 0 18px;
        color: #929da4;
        font-size: 11px;
    }

    .checkout-button {
        width: 100%;
        padding: 15px;
        border: none;
        border-radius: 5px;
        background: #29b24a;
        color: white;
        font-size: 13px;
        font-weight: 650;
        cursor: pointer;
        transition: background 0.2s ease;
    }

    .checkout-button:hover,
    .continue-button:hover {
        background: #23963e;
    }

    .continue-link {
        width: 100%;
        margin-top: 13px;
        border: none;
        background: transparent;
        color: #71808a;
        font-size: 12px;
        cursor: pointer;
    }

    @media (max-width: 480px) {
        .cart-drawer {
            width: 100%;
        }

        .cart-content {
            padding: 18px;
        }

        .cart-header,
        .cart-footer {
            padding-left: 20px;
            padding-right: 20px;
        }
    }
</style>
