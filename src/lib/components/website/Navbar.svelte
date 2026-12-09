<script lang="ts">
    import { onMount } from 'svelte';
    import type { Category, Subcategory } from '#lib/types.ts';
    import logo from '#lib/assets/logo2.png';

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
    <a href="/" class="nav-link">Home</a>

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

    <a href="/about" class="nav-link">About Us</a>
    <a href="/contact" class="nav-link">Contact Us</a>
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

    /* Solid background */
    background: #ffffff;
    border-bottom: 1px solid var(--nav-border);

    /* Very subtle separation */
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.025);
}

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

/* Desktop navigation */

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
    position: relative;
    height: 100%;
    display: flex;
    align-items: center;
}

/* Mega menu */

.shop-dropdown {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: min(850px, 90vw);
    max-height: 70vh;
    overflow-y: auto;
    background: #fff;
    border: 1px solid var(--nav-border);
    border-radius: 0 0 16px 16px;
    box-shadow: 0 18px 45px rgb(24 50 70 / 0.10);
    animation: megaMenuIn 0.22s ease;
    z-index: 200;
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
}

.dropdown-subcategory {
    font-size: 13px;
    color: var(--nav-muted);
    text-decoration: none;
    transition: color 0.2s ease, transform 0.2s ease;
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

/* Right actions */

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
    transition: color 0.2s ease, transform 0.2s ease;
}

.cart-link:hover {
    color: var(--nav-green);
    transform: translateY(-2px);
}

.cart-link svg {
    width: 23px;
    height: 23px;
}

.menu-toggle {
    display: flex;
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
.menu-toggle:hover span:last-child {
    width: 16px;
}
/* Mobile overlay */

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

/* Mobile drawer */

.mobile-drawer {
    position: fixed;
    top: 0;
    right: 0;
    z-index: 1001;
    width: min(400px, 88vw);
    height: 100dvh;
    display: flex;
    flex-direction: column;
    background: #fff;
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

.drawer-content {
    display: flex;
    flex-direction: column;
    flex: 1;
    overflow-y: auto;
    padding: 18px 25px 28px;
}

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

.drawer-categories {
    padding: 8px 0 14px 12px;
    border-bottom: 1px solid var(--nav-border);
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
}

.drawer-subcategories a:hover,
.drawer-subcategories .view-all {
    color: var(--nav-green);
}

.drawer-subcategories .view-all {
    font-weight: 650;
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
    font-size: 14px;
    font-weight: 600;
    color: var(--nav-text);
    text-decoration: none;
}

/* Animations */

@keyframes megaMenuIn {
    from {
        opacity: 0;
        transform: translate(-50%, -8px);
    }
    to {
        opacity: 1;
        transform: translate(-50%, 0);
    }
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}

/* Tablet */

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

/* Mobile */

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

    /* Keep the rest of your existing mobile CSS */
}

@media (min-width: 769px) {
    .mobile-drawer,
    .drawer-overlay {
        display: none;
    }
}

</style>