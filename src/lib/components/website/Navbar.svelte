<script lang="ts">
    import { onMount } from 'svelte';
    import type { Category, Subcategory } from '#lib/types.ts';
    import logo from '#lib/assets/logo.png';

    type NavigationCategory = Category & {
        subcategories: Subcategory[];
    };

    type Id = Category['id'];

    let categories = $state<NavigationCategory[]>([]);
    let loading = $state(true);

    // desktop mega menu
    let shopOpen = $state(false);

    // mobile drawer (separate state from desktop)
    let mobileOpen = $state(false);
    let mobileShopOpen = $state(false);
    let activeCategory = $state<Id | null>(null);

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

    // lock page scroll while the drawer is open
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

    // hover only for a real mouse, so touch devices don't open then instantly close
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

<header class="navbar">
    <!-- LOGO -->
    <a href="/" class="navbar-logo" onclick={closeMenu}>
        <img src={logo} alt="Derma Glow" />
    </a>

    <!-- DESKTOP NAVIGATION -->
    <nav class="desktop-nav" aria-label="Main navigation">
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
                <span class="chevron" class:chevron-open={shopOpen} aria-hidden="true"></span>
            </button>

            {#if shopOpen}
                <div class="shop-dropdown" id="shop-mega-menu">
                    {#if loading}
                        <p class="dropdown-message">Loading categories...</p>
                    {:else if categories.length === 0}
                        <p class="dropdown-message">No categories available.</p>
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
            {/if}
        </div>

        <a href="/about" class="nav-link">About us</a>
        <a href="/contact" class="nav-link">Contact us</a>
    </nav>

    <!-- RIGHT ACTIONS -->
    <div class="navbar-actions">
        <a href="/cart" class="cart-link" aria-label="Shopping cart">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
        </a>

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
    <div class="drawer-header">
        <a href="/" onclick={closeMenu}>
            <img src={logo} alt="Derma Glow" />
        </a>

        <button class="close-drawer" onclick={closeMenu} aria-label="Close navigation">
            &times;
        </button>
    </div>

    <div class="drawer-content">
        <div class="drawer-navigation">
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
                    <span class="drawer-arrow" aria-hidden="true">{mobileShopOpen ? '−' : '+'}</span>
                </button>

                {#if mobileShopOpen}
                    <div class="drawer-categories">
                        {#if loading}
                            <p class="dropdown-message">Loading categories...</p>
                        {:else if categories.length === 0}
                            <p class="dropdown-message">No categories available.</p>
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
                                        <div class="drawer-subcategories">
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

            <a href="/about" class="drawer-main-link" onclick={closeMenu}>About us</a>
            <a href="/contact" class="drawer-main-link" onclick={closeMenu}>Contact us</a>
        </div>

        <div class="drawer-footer">
            <a href="/cart" class="drawer-cart" onclick={closeMenu}>Shopping cart</a>
        </div>
    </div>
</aside>

<style>
    /* Variables are global so they work on the navbar, dropdown and drawer */
    :global(:root) {
        --nav-height: 82px;
        --nav-height-mobile: 72px;
        --nav-border: #eef1ee;
        --nav-text: #1f2a24;
        --nav-muted: #6b7a72;
        --nav-soft: #f4f9f5;
        --nav-font: var(--font-sans, 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif);
    }

    /* ---------- NAVBAR ---------- */

    .navbar,
    .mobile-drawer {
        font-family: var(--nav-font);
    }

    .navbar {
        position: sticky;
        top: 0;
        z-index: 100;
        width: 100%;
        height: var(--nav-height);
        padding: 0 5%;
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        background: #fff;
        border-bottom: 1px solid var(--nav-border);
    }

    .navbar-logo {
        display: inline-flex;
        justify-self: start;
    }

    .navbar-logo img {
        width: 145px;
        height: auto;
        display: block;
        object-fit: contain;
    }

    /* ---------- DESKTOP NAV ---------- */

    .desktop-nav {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: clamp(32px, 5vw, 72px);
        height: 100%;
    }

    .nav-link {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 0;
        font: inherit;
        font-size: 14px;
        font-weight: 500;
        letter-spacing: 0.01em;
        color: var(--nav-text);
        text-decoration: none;
        background: transparent;
        border: none;
        cursor: pointer;
        transition: color 0.25s ease;
    }

    /* soft underline on hover */
    .nav-link::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 2px;
        border-radius: 2px;
        background: var(--color-primary, #29b24a);
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.3s ease;
    }

    .nav-link:hover,
    .nav-link.active {
        color: var(--color-primary, #29b24a);
    }

    .nav-link:hover::after,
    .nav-link.active::after {
        transform: scaleX(1);
    }

    .nav-link:focus-visible,
    .cart-link:focus-visible,
    .menu-toggle:focus-visible,
    .close-drawer:focus-visible {
        outline: 2px solid var(--color-secondary, #0278bd);
        outline-offset: 4px;
    }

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

    .shop-wrapper {
        /* no position: relative here, so the dropdown spans the whole navbar */
        height: 100%;
        display: flex;
        align-items: center;
    }

    /* ---------- MEGA MENU ---------- */

    .shop-dropdown {
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        max-height: min(70vh, 560px);
        overflow-y: auto;
        background: #fff;
        border-bottom: 1px solid var(--nav-border);
        box-shadow: 0 18px 30px rgba(31, 42, 36, 0.06);
        z-index: 200;
        animation: megaMenuIn 0.22s ease;
    }

    .mega-menu-content {
        width: min(100% - 10%, 1300px);
        margin: 0 auto;
        padding: 40px 0 46px;
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        column-gap: 56px;
        row-gap: 34px;
        align-items: start;
    }

    .dropdown-category {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
        min-width: 0;
    }

    .dropdown-category-title {
        width: 100%;
        padding-bottom: 10px;
        margin-bottom: 4px;
        font-size: 15px;
        font-weight: 600;
        line-height: 1.3;
        color: var(--nav-text);
        text-decoration: none;
        border-bottom: 2px solid var(--nav-soft);
        transition: color 0.2s ease;
    }

    .dropdown-subcategory {
        font-size: 14px;
        line-height: 1.5;
        color: var(--nav-muted);
        text-decoration: none;
        transition:
            color 0.2s ease,
            transform 0.2s ease;
    }

    .dropdown-category-title:hover,
    .dropdown-subcategory:hover {
        color: var(--color-primary, #29b24a);
    }

    .dropdown-subcategory:hover {
        transform: translateX(3px);
    }

    .dropdown-message {
        padding: 30px 5%;
        font-size: 14px;
        color: #888;
    }

    @media (max-width: 1024px) {
        .mega-menu-content {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            column-gap: 32px;
        }
    }

    /* ---------- ACTIONS ---------- */

    .navbar-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 20px;
    }

    .cart-link {
        display: flex;
        align-items: center;
        color: var(--nav-text);
        transition:
            color 0.2s ease,
            transform 0.2s ease;
    }

    .cart-link:hover {
        color: var(--color-primary, #29b24a);
        transform: translateY(-2px);
    }

    .menu-toggle {
        display: none;
    }

    /* ---------- MOBILE DRAWER ---------- */

    .drawer-overlay {
        position: fixed;
        inset: 0;
        z-index: 1000;
        border: none;
        padding: 0;
        background: rgba(31, 42, 36, 0.4);
        cursor: pointer;
        animation: fadeIn 0.25s ease;
    }

    .mobile-drawer {
        position: fixed;
        top: 0;
        right: 0;
        z-index: 1001;
        width: min(390px, 88vw);
        height: 100dvh;
        display: flex;
        flex-direction: column;
        background: #fff;
        box-shadow: -10px 0 40px rgba(31, 42, 36, 0.12);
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
        width: 130px;
        height: auto;
        display: block;
    }

    .close-drawer {
        border: none;
        background: transparent;
        font-size: 32px;
        line-height: 1;
        color: #555;
        cursor: pointer;
    }

    .drawer-content {
        display: flex;
        flex-direction: column;
        flex: 1;
        overflow-y: auto;
        padding: 14px 24px 26px;
    }

    .drawer-main-link {
        width: 100%;
        min-height: 56px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font: inherit;
        font-size: 16px;
        font-weight: 500;
        text-align: left;
        color: var(--nav-text);
        text-decoration: none;
        background: transparent;
        border: none;
        border-bottom: 1px solid var(--nav-border);
        cursor: pointer;
    }

    .drawer-arrow {
        font-size: 20px;
        font-weight: 300;
        color: var(--color-primary, #29b24a);
    }

    .drawer-categories {
        padding: 4px 0 12px 12px;
        border-bottom: 1px solid var(--nav-border);
    }

    .category-toggle {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 8px;
        font: inherit;
        font-size: 15px;
        text-align: left;
        color: var(--nav-text);
        background: transparent;
        border: none;
        cursor: pointer;
    }

    .category-toggle span:last-child {
        font-size: 18px;
        color: var(--color-primary, #29b24a);
    }

    .drawer-subcategories {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin-left: 8px;
        padding: 3px 0 10px 15px;
        border-left: 2px solid var(--nav-soft);
    }

    .drawer-subcategories a {
        padding: 9px 5px;
        font-size: 14px;
        color: var(--nav-muted);
        text-decoration: none;
    }

    .drawer-subcategories a:hover,
    .drawer-subcategories .view-all {
        color: var(--color-primary, #29b24a);
    }

    .drawer-subcategories .view-all {
        font-weight: 600;
    }

    .drawer-footer {
        margin-top: auto;
        padding-top: 20px;
        border-top: 1px solid var(--nav-border);
    }

    .drawer-cart {
        display: flex;
        align-items: center;
        padding: 15px 0;
        font-size: 15px;
        font-weight: 600;
        color: var(--color-primary, #29b24a);
        text-decoration: none;
    }

    /* ---------- ANIMATIONS ---------- */

    @keyframes megaMenuIn {
        from {
            opacity: 0;
            transform: translateY(-8px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .shop-dropdown,
        .drawer-overlay {
            animation: none;
        }

        .mobile-drawer,
        .nav-link::after,
        .chevron {
            transition: none;
        }
    }

    /* ---------- RESPONSIVE ---------- */

    @media (max-width: 768px) {
        .navbar {
            height: var(--nav-height-mobile);
            padding: 0 20px;
            display: flex;
            justify-content: space-between;
        }

        .navbar-logo img {
            width: 125px;
        }

        .desktop-nav {
            display: none;
        }

        .menu-toggle {
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: 5px;
            width: 30px;
            height: 35px;
            padding: 4px;
            border: none;
            background: transparent;
            cursor: pointer;
        }

        .menu-toggle span {
            display: block;
            width: 22px;
            height: 2px;
            border-radius: 2px;
            background: var(--nav-text);
        }

        .navbar-actions {
            gap: 18px;
        }

        .cart-link svg {
            width: 23px;
            height: 23px;
        }
    }

    @media (min-width: 769px) {
        .mobile-drawer,
        .drawer-overlay {
            display: none;
        }
    }
</style>