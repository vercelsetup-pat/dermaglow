
<script lang="ts">
    import ProductCard from '#lib/components/website/ProductCard.svelte';

    let { data } = $props();

    const title = $derived(
        data.subcategory?.name ?? data.category?.name ?? 'All Products'
    );

    const selectedCategory = $derived(
        data.subcategory?.id
            ? `subcategory-${data.subcategory.id}`
            : 'all'
    );
</script>

<svelte:head>
    <title>{title} | Derma Glow</title>
</svelte:head>

<section class="shop">
    {#if data.category && data.subcategories.length > 0}
        <div class="category-filter mt-14">
            <label for="category-select">Browse category</label>

            <div class="select-wrapper">
                <select
                    id="category-select"
                    value={selectedCategory}
                    onchange={(event) => {
                        const value = event.currentTarget.value;

                        if (value === 'all') {
                            window.location.href = `/shop?categoryId=${data.category.id}`;
                        } else {
                            const subcategoryId = value.replace('subcategory-', '');
                            window.location.href =
                                `/shop?categoryId=${data.category.id}&subcategoryId=${subcategoryId}`;
                        }
                    }}
                >
                    <option value="all">
                        All {data.category.name}
                    </option>

                    {#each data.subcategories as sub (sub.id)}
                        <option value={`subcategory-${sub.id}`}>
                            {sub.name}
                        </option>
                    {/each}
                </select>

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    class="select-icon"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m6 9 6 6 6-6"
                    />
                </svg>
            </div>
        </div>
    {/if}

    {#if data.products.length === 0}
        <div class="empty">
            <p>No products found here yet.</p>
        </div>
    {:else}
        <div class="grid">
            {#each data.products as product (product.id)}
                <ProductCard {product} />
            {/each}
        </div>
    {/if}
</section>

<style>
    .shop {
        width: min(100% - 10%, 1300px);
        margin: 0 auto;
        padding: 42px 0 80px;
    }

    .category-filter {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        margin-bottom: 30px;
    }

    .category-filter label {
        color: #444;
        font-size: 14px;
        font-weight: 500;
    }

    .select-wrapper {
        position: relative;
        width: 240px;
    }

    .select-wrapper select {
        width: 100%;
        height: 44px;
        appearance: none;
        padding: 0 42px 0 15px;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        outline: none;
        background: #fff;
        color: #303030;
        font-family: inherit;
        font-size: 13px;
        cursor: pointer;
        transition: border-color 0.2s ease;
    }

    .select-wrapper select:hover,
    .select-wrapper select:focus {
        border-color: #0278bd;
    }

    .select-icon {
        position: absolute;
        top: 50%;
        right: 14px;
        width: 17px;
        height: 17px;
        color: #777;
        pointer-events: none;
        transform: translateY(-50%);
    }

    /* Product grid */

    .grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 32px 24px;
    }

    .empty {
        padding: 70px 20px;
        text-align: center;
        color: #858585;
        font-size: 14px;
    }

    @media (max-width: 1024px) {
        .grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 28px 18px;
        }
    }

    @media (max-width: 768px) {
        .shop {
            width: calc(100% - 36px);
            padding: 30px 0 55px;
        }

        .header {
            margin-bottom: 24px;
        }

        h1 {
            font-size: 27px;
        }

        .category-filter {
            align-items: stretch;
            flex-direction: column;
            gap: 10px;
            margin-bottom: 24px;
        }

        .select-wrapper {
            width: 100%;
        }

        .grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 26px 14px;
        }
    }

    @media (max-width: 380px) {
        .shop {
            width: calc(100% - 28px);
        }

        .grid {
            gap: 22px 10px;
        }
    }
</style>
