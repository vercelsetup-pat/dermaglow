
<script lang="ts">
    import { onMount } from 'svelte';
    import { fly, slide } from 'svelte/transition';
    import type { Category, Subcategory } from '#lib/types.ts';
    import logo from '#lib/assets/logo2.png';
    import { cartItems } from './cart.svelte.ts';
    import CartDrawer from './CartDrawer.svelte';

    type NavigationCategory = Category & {
        subcategories: Subcategory[];
    };

    type Id = Category['id'];

    let categories = $state<NavigationCategory[]>([]);
    let loading = $state(true);
    let shopOpen = $state(false);
    let mobileOpen = $state(false);
    let mobileShopOpen = $state(false);
    let activeCategory = $state<Id | null>(null);
    let cartOpen = $state(false);
    const cartCount = $derived(
        cartItems.reduce(
            (total, item) => total + item.quantity,
            0
        )
    );
    async function loadNavigation() {
        loading = true;

        try {
            const response = await fetch('/api/categories');
            if (!response.ok) throw new Error('Failed to load categories');

            const result = await response.json();
            if (!result.success) return;

            const activeCategories: Category[] = result.data.filter(
                (category: Category) => category.isActive !== false
            );

            categories = await Promise.all(
                activeCategories.map(async (category) => {
                    try {
                        const subResponse = await fetch(
                            `/api/subcategories?categoryId=${category.id}`
                        );
                        const subResult = await subResponse.json();

                        return {
                            ...category,
                            subcategories: subResult.success
                                ? subResult.data.filter(
                                      (sub: Subcategory) => sub.isActive !== false
                                  )
                                : []
                        };
                    } catch {
                        return { ...category, subcategories: [] };
                    }
                })
            );
        } catch (error) {
            console.error('Error loading navigation:', error);
        } finally {
            loading = false;
        }
    }

    onMount(loadNavigation);

    $effect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    });

    function toggleCategory(id: Id) {
        activeCategory = activeCategory === id ? null : id;
    }

    function closeMenu() {
        mobileOpen = false;
        mobileShopOpen = false;
        activeCategory = null;
    }

    function handlePointerEnter(event: PointerEvent) {
        if (event.pointerType === 'mouse') shopOpen = true;
    }

    function handlePointerLeave(event: PointerEvent) {
        if (event.pointerType === 'mouse') shopOpen = false;
    }
</script>

<svelte:window
    onkeydown={(event) => {
        if (event.key === 'Escape') {
            closeMenu();
            shopOpen = false;
        }
    }}
/>

<!-- NAVBAR -->
<header class="navbar">

    <!-- LOGO -->
    <a href="/" class="navbar-logo" onclick={closeMenu}>
        <img src={logo} alt="Derma Glow" />
    </a>

    <!-- DESKTOP NAVIGATION -->
    <nav class="desktop-nav" aria-label="Main navigation">
        <a href="/" class="nav-link">Home</a>

        <!-- SHOP MEGA MENU -->
        <div
            class="shop-wrapper"
            role="presentation"
            onpointerenter={handlePointerEnter}
            onpointerleave={handlePointerLeave}
        >
            <button
                class="nav-link"
                class:active={shopOpen}
                onclick={() => (shopOpen = !shopOpen)}
                aria-expanded={shopOpen}
                aria-controls="shop-mega-menu"
            >
                Shop
                <span class="chevron" class:chevron-open={shopOpen}></span>
            </button>

            {#if shopOpen && !loading}
                <div class="shop-dropdown" id="shop-mega-menu">
                    <div
                        class="shop-dropdown-panel"
                        transition:fly={{ y: -10, duration: 250, opacity: 0 }}
                    >
                        {#if categories.length === 0}
                            <p class="dropdown-message">
                                No categories available.
                            </p>
                        {:else}
                            <div class="mega-menu-content">
                                {#each categories as category (category.id)}
                                    <div class="dropdown-category">
                                        <a
                                            href={`/shop?categoryId=${category.id}`}
                                            onclick={() => (shopOpen = false)}
                                            class="dropdown-category-title"
                                        >
                                            {category.name}
                                        </a>

                                        {#each category.subcategories as sub (sub.id)}
                                            <a
                                                href={`/shop?categoryId=${category.id}&subcategoryId=${sub.id}`}
                                                onclick={() => (shopOpen = false)}
                                                class="dropdown-subcategory"
                                            >
                                                {sub.name}
                                            </a>
                                        {/each}
                                    </div>
                                {/each}
                            </div>
                        {/if}
                    </div>
                </div>
            {/if}
        </div>

        <a href="/contact" class="nav-link">Contact Us</a>
    </nav>

    <!-- RIGHT ACTIONS -->
    <div class="navbar-actions">
        <button class="cart-link" onclick={() => (cartOpen = true)} aria-label={`Shopping cart, ${cartCount} items`}>
            <span class="cart-icon-wrapper">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1em"
                    height="1em"
                    viewBox="0 0 24 24"
                >
                    <title>shopping-bag</title>
                    <g
                        fill="none"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1.75"
                    >
                        <path
                            d="M4.36 3.91 Q5.52 2.28 7.52 2.28 L16.48 2.28 Q18.48 2.28 19.64 3.91 L20.02 4.43 Q21.18 6.06 21.18 8.06 L21.18 19.72 Q21.18 21.72 19.18 21.72 L4.82 21.72 Q2.82 21.72 2.82 19.72 L2.82 8.06 Q2.82 6.06 3.98 4.43 Z"
                        />
                        <path d="M3.13 6.06 L20.87 6.06" />
                        <path d="M8.22 10.38 A3.78 3.78 0 0 0 15.78 10.38" />
                    </g>
                </svg>
                {#if cartCount > 0}
                    <span class="cart-count">
                        {cartCount > 99 ? '99+' : cartCount}
                    </span>
                {/if}
            </span>
        </button>

        <!-- MOBILE MENU BUTTON -->
        <button
            class="menu-toggle"
            onclick={() => (mobileOpen = true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
        >
            <span></span>
            <span></span>
            <span></span>
        </button>
    </div>
    <CartDrawer bind:open={cartOpen} />
</header>

<!-- MOBILE OVERLAY -->
{#if mobileOpen}
    <button
        class="drawer-overlay"
        aria-label="Close navigation menu"
        tabindex="-1"
        onclick={closeMenu}
    ></button>
{/if}

<!-- MOBILE DRAWER -->
<aside
    class="mobile-drawer"
    class:drawer-open={mobileOpen}
    inert={!mobileOpen}
    aria-label="Mobile navigation"
>
    <!-- DRAWER HEADER -->
    <div class="drawer-header">
        <a href="/" onclick={closeMenu}>
            <img src={logo} alt="Derma Glow" />
        </a>

        <button
            class="close-drawer"
            onclick={closeMenu}
            aria-label="Close navigation"
        >
            &times;
        </button>
    </div>

    <!-- DRAWER CONTENT -->
    <div class="drawer-content">
        <div class="drawer-navigation">

            <!-- MOBILE SHOP -->
            <div class="drawer-shop">
                <button
                    class="drawer-main-link"
                    onclick={() => {
                        mobileShopOpen = !mobileShopOpen;
                        activeCategory = null;
                    }}
                    aria-expanded={mobileShopOpen}
                >
                    <span>Shop</span>
                    <span class="drawer-arrow" aria-hidden="true">
                        {mobileShopOpen ? '−' : '+'}
                    </span>
                </button>

                {#if mobileShopOpen && !loading}
                    <div
                        class="drawer-categories"
                        transition:slide={{ duration: 300 }}
                    >
                        {#if categories.length === 0}
                            <p class="dropdown-message">
                                No categories available.
                            </p>
                        {:else}
                            {#each categories as category (category.id)}
                                <div class="drawer-category">
                                    <button
                                        class="category-toggle"
                                        onclick={() => toggleCategory(category.id)}
                                        aria-expanded={activeCategory === category.id}
                                    >
                                        <span>{category.name}</span>
                                        <span aria-hidden="true">
                                            {activeCategory === category.id ? '−' : '+'}
                                        </span>
                                    </button>

                                    {#if activeCategory === category.id}
                                        <div
                                            class="drawer-subcategories"
                                            transition:slide={{ duration: 250 }}
                                        >
                                            <a
                                                href={`/shop?categoryId=${category.id}`}
                                                onclick={closeMenu}
                                                class="view-all"
                                            >
                                                View all {category.name}
                                            </a>

                                            {#each category.subcategories as sub (sub.id)}
                                                <a
                                                    href={`/shop?categoryId=${category.id}&subcategoryId=${sub.id}`}
                                                    onclick={closeMenu}
                                                >
                                                    {sub.name}
                                                </a>
                                            {/each}
                                        </div>
                                    {/if}
                                </div>
                            {/each}
                        {/if}
                    </div>
                {/if}
            </div>

            <!-- OTHER LINKS -->
            <a
                href="/"
                class="drawer-main-link"
                onclick={closeMenu}
            >
                Home
            </a>

            <a
                href="/contact"
                class="drawer-main-link"
                onclick={closeMenu}
            >
                Contact us
            </a>
        </div>

        <!-- DRAWER FOOTER -->
        <div class="drawer-footer">
            <a href="/cart" class="drawer-cart" onclick={closeMenu}>
                Shopping cart
            </a>
        </div>
    </div>
</aside>

<style>
    :global(:root) {
        --nav-height: 68px;
        --nav-height-mobile: 62px;

        --nav-border: #edf0f2;
        --nav-text: #343a40;
        --nav-muted: #71808a;
        --nav-soft: #f5f7f8;
        --nav-green: #29b24a;
        --nav-blue: #0278bd;

        --nav-font: var(--font-sans, 'Inter', system-ui, sans-serif);
    }

    .navbar,
    .mobile-drawer {
        font-family: var(--nav-font);
    }

    /* =========================
       MAIN NAVBAR
    ========================= */

    .navbar {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 999;

        width: 100%;
        height: var(--nav-height);
        padding: 0 clamp(24px, 6%, 100px);

        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;

        background: #ffffff;
        border-bottom: 1px solid var(--nav-border);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.025);
    }

    /* LOGO */

    .navbar-logo {
        display: inline-flex;
        justify-self: start;
        align-items: center;
    }

    .navbar-logo img {
        width: 118px;
        height: auto;
        display: block;
        object-fit: contain;
    }

    /* =========================
       DESKTOP NAVIGATION
    ========================= */

    .desktop-nav {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: clamp(26px, 3.5vw, 52px);
        height: 100%;
    }

    .nav-link {
        position: relative;

        display: inline-flex;
        align-items: center;
        gap: 7px;

        padding: 9px 0;

        font-family: inherit;
        font-size: 13px;
        font-weight: 500;
        letter-spacing: 0.1px;

        color: #343a40;
        text-decoration: none;

        background: transparent;
        border: none;
        cursor: pointer;

        transition: color 0.2s ease;
    }

    .nav-link:hover,
    .nav-link.active {
        color: var(--nav-green);
    }

    .nav-link::after {
        content: '';
        position: absolute;
        bottom: 1px;
        left: 0;

        width: 100%;
        height: 2px;

        border-radius: 5px;
        background: var(--nav-green);

        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.25s ease;
    }

    .nav-link:hover::after,
    .nav-link.active::after {
        transform: scaleX(1);
    }

    .nav-link:focus-visible,
    .cart-link:focus-visible,
    .menu-toggle:focus-visible,
    .close-drawer:focus-visible {
        outline: 2px solid var(--nav-text);
        outline-offset: 5px;
    }

    .cart-icon-wrapper {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .cart-count {
        position: absolute;
        top: -9px;
        right: -10px;

        min-width: 18px;
        height: 18px;
        padding: 0 4px;

        display: flex;
        align-items: center;
        justify-content: center;

        border-radius: 50px;
        background: #29b24a;
        color: #ffffff;

        font-size: 10px;
        font-weight: 700;
        line-height: 1;
    }

    /* CHEVRON */

    .chevron {
        width: 6px;
        height: 6px;

        border-right: 1.5px solid currentColor;
        border-bottom: 1.5px solid currentColor;

        transform: translateY(-2px) rotate(45deg);
        transition: transform 0.25s ease;
    }

    .chevron-open {
        transform: translateY(1px) rotate(225deg);
    }

    /* =========================
       DESKTOP SHOP MEGA MENU
    ========================= */

    .shop-wrapper {
        position: relative;
        height: 100%;

        display: flex;
        align-items: center;
    }

    .shop-dropdown {
        position: absolute;
        top: 100%;
        left: 50%;

        transform: translateX(-50%);

        width: min(850px, 90vw);
        max-height: 70vh;
        overflow-y: auto;

        z-index: 200;
    }

    .shop-dropdown-panel {
        background: #ffffff;
        border: 1px solid var(--nav-border);
        border-radius: 0 0 16px 16px;
        box-shadow: 0 18px 45px rgb(24 50 70 / 0.10);
        overflow: hidden;
    }

    .mega-menu-content {
        padding: 34px;

        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 30px;
    }

    .dropdown-category {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
    }

    .dropdown-category-title {
        font-size: 14px;
        font-weight: 650;
        color: var(--nav-text);
        text-decoration: none;
        transition: color 0.2s ease;
    }

    .dropdown-subcategory {
        font-size: 13px;
        color: var(--nav-muted);
        text-decoration: none;

        transition:
            color 0.2s ease,
            transform 0.2s ease;
    }

    .dropdown-category-title:hover,
    .dropdown-subcategory:hover {
        color: var(--nav-green);
    }

    .dropdown-subcategory:hover {
        transform: translateX(3px);
    }

    .dropdown-message {
        padding: 25px;
        color: #777;
        font-size: 13px;
    }

    /* =========================
       RIGHT ACTIONS
    ========================= */

    .navbar-actions {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 22px;
    }

    .cart-link {
        display: flex;
        align-items: center;
        color: var(--nav-blue);

        transition:
            color 0.2s ease,
            transform 0.2s ease;
    }

    .cart-link:hover {
        color: var(--nav-green);
        transform: translateY(-2px);
    }

    .cart-link svg {
        width: 23px;
        height: 23px;
    }

    /* =========================
       MOBILE MENU BUTTON
    ========================= */

    .menu-toggle {
        display: none;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 5px;

        width: 36px;
        height: 38px;
        padding: 4px;

        border: none;
        background: transparent;
        cursor: pointer;
    }

    .menu-toggle span {
        display: block;
        width: 23px;
        height: 2px;

        background: var(--nav-blue);
        border-radius: 2px;

        transition: width 0.2s ease;
    }

    .menu-toggle:hover span:last-child,
    .menu-toggle:focus-visible span:last-child {
        width: 16px;
    }

    /* =========================
       MOBILE OVERLAY
    ========================= */

    .drawer-overlay {
        position: fixed;
        inset: 0;
        z-index: 1000;

        border: none;
        padding: 0;

        background: rgba(20, 35, 48, 0.42);
        backdrop-filter: blur(3px);

        cursor: pointer;
        animation: fadeIn 0.25s ease;
    }

    /* =========================
       MOBILE DRAWER
    ========================= */

    .mobile-drawer {
        position: fixed;
        top: 0;
        right: 0;
        z-index: 1001;

        width: min(400px, 88vw);
        height: 100dvh;

        display: flex;
        flex-direction: column;

        background: #ffffff;
        box-shadow: -15px 0 50px rgba(20, 35, 48, 0.12);

        transform: translateX(105%);
        visibility: hidden;

        transition:
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            visibility 0.35s;
    }

    .mobile-drawer.drawer-open {
        transform: translateX(0);
        visibility: visible;
    }

    /* DRAWER HEADER */

    .drawer-header {
        height: var(--nav-height-mobile);
        padding: 0 24px;

        display: flex;
        justify-content: space-between;
        align-items: center;

        border-bottom: 1px solid var(--nav-border);
        flex-shrink: 0;
    }

    .drawer-header img {
        width: 125px;
        height: auto;
        display: block;
    }

    .close-drawer {
        border: none;
        background: transparent;

        font-size: 30px;
        color: #50616c;

        cursor: pointer;
    }

    /* DRAWER CONTENT */

    .drawer-content {
        display: flex;
        flex-direction: column;
        flex: 1;

        overflow-y: auto;
        padding: 18px 25px 28px;
    }

    .drawer-navigation {
        display: flex;
        flex-direction: column;
    }

    /* MAIN LINKS */

    .drawer-main-link {
        width: 100%;
        min-height: 58px;

        display: flex;
        align-items: center;
        justify-content: space-between;

        font: inherit;
        font-size: 15px;
        font-weight: 550;
        text-align: left;

        color: #3e5361;
        text-decoration: none;

        background: transparent;
        border: none;
        border-bottom: 1px solid var(--nav-border);

        cursor: pointer;
    }

    .drawer-arrow {
        font-size: 21px;
        font-weight: 300;
        color: var(--nav-green);
    }

    /* MOBILE CATEGORIES */

    .drawer-categories {
        padding: 8px 0 14px 12px;
        border-bottom: 1px solid var(--nav-border);
    }

    .drawer-category {
        width: 100%;
    }

    .category-toggle {
        width: 100%;

        display: flex;
        align-items: center;
        justify-content: space-between;

        padding: 13px 8px;

        font: inherit;
        font-size: 14px;
        text-align: left;

        color: var(--nav-text);
        background: transparent;
        border: none;

        cursor: pointer;
    }

    .category-toggle span:last-child {
        font-size: 18px;
        color: var(--nav-green);
    }

    /* MOBILE SUBCATEGORIES */

    .drawer-subcategories {
        display: flex;
        flex-direction: column;
        gap: 3px;

        margin-left: 8px;
        padding: 5px 0 12px 15px;

        border-left: 2px solid var(--nav-soft);
    }

    .drawer-subcategories a {
        padding: 9px 5px;

        font-size: 13px;
        color: var(--nav-muted);
        text-decoration: none;

        transition: color 0.2s ease;
    }

    .drawer-subcategories a:hover,
    .drawer-subcategories .view-all {
        color: var(--nav-green);
    }

    .drawer-subcategories .view-all {
        font-weight: 650;
    }

    /* DRAWER FOOTER */

    .drawer-footer {
        margin-top: auto;
        padding-top: 20px;
        border-top: 1px solid var(--nav-border);
    }

    .drawer-cart {
        display: flex;
        align-items: center;

        padding: 15px 0;

        font-size: 14px;
        font-weight: 600;

        color: var(--nav-text);
        text-decoration: none;
    }

    /* =========================
       GENERAL ANIMATIONS
    ========================= */

    @keyframes fadeIn {
        from {
            opacity: 0;
        }

        to {
            opacity: 1;
        }
    }

    /* REDUCED MOTION */

    @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    }

    /* =========================
       TABLET
    ========================= */

    @media (max-width: 1024px) {
        .mega-menu-content {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 25px;
        }

        .desktop-nav {
            gap: 22px;
        }

        .navbar {
            padding: 0 3%;
        }
    }

    /* =========================
       MOBILE
    ========================= */

    @media (max-width: 768px) {
        .navbar {
            height: var(--nav-height-mobile);
            padding: 0 20px;

            display: flex;
            justify-content: space-between;
            align-items: center;

            background: #ffffff;
            border-bottom: 1px solid var(--nav-border);
        }

        .navbar-logo img {
            width: 105px;
        }

        .desktop-nav {
            display: none;
        }

        .cart-link {
            color: var(--nav-blue);
        }

        .menu-toggle {
            display: flex;
        }
    }

    /* HIDE MOBILE DRAWER ON DESKTOP */

    @media (min-width: 769px) {
        .mobile-drawer,
        .drawer-overlay {
            display: none;
        }
    }
</style>
