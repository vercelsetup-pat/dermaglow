<script lang="ts">
	import ProductCard from '#lib/components/website/ProductCard.svelte';

	let { data } = $props();

	const title = $derived(data.subcategory?.name ?? data.category?.name ?? 'All products');
</script>

<svelte:head>
	<title>{title} | Derma Glow</title>
</svelte:head>

<section class="shop">
	<header class="header">
		<nav class="breadcrumb" aria-label="Breadcrumb">
			<a href="/shop">Shop</a>

			{#if data.category}
				<span>/</span>
				<a href={`/shop?categoryId=${data.category.id}`}>{data.category.name}</a>
			{/if}

			{#if data.subcategory}
				<span>/</span>
				<span class="current">{data.subcategory.name}</span>
			{/if}
		</nav>

		<h1>{title}</h1>
		<p class="count">{data.products.length} products</p>
	</header>

	{#if data.category && data.subcategories.length > 0}
		<div class="chips">
			<a
				href={`/shop?categoryId=${data.category.id}`}
				class="chip"
				class:selected={!data.subcategory}
			>
				All
			</a>

			{#each data.subcategories as sub (sub.id)}
				<a
					href={`/shop?categoryId=${data.category.id}&subcategoryId=${sub.id}`}
					class="chip"
					class:selected={data.subcategory?.id === sub.id}
				>
					{sub.name}
				</a>
			{/each}
		</div>
	{/if}

	{#if data.products.length === 0}
		<p class="empty">No products found here yet.</p>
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
		padding: 40px 0 70px;
	}

	.header {
		margin-bottom: 26px;
	}

	.breadcrumb {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-bottom: 10px;
		font-size: 13px;
		color: #6b7a72;
	}

	.breadcrumb a {
		color: inherit;
		text-decoration: none;
	}

	.breadcrumb a:hover {
		color: var(--color-primary, #29b24a);
	}

	.breadcrumb .current {
		color: #1f2a24;
	}

	h1 {
		margin: 0;
		font-size: clamp(26px, 3vw, 34px);
		font-weight: 600;
		color: #1f2a24;
	}

	.count {
		margin: 6px 0 0;
		font-size: 14px;
		color: #6b7a72;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-bottom: 32px;
	}

	.chip {
		padding: 8px 18px;
		border: 1px solid #e3ebe5;
		border-radius: 999px;
		font-size: 14px;
		color: #3d4a43;
		text-decoration: none;
		transition:
			background 0.2s ease,
			color 0.2s ease,
			border-color 0.2s ease;
	}

	.chip:hover {
		border-color: var(--color-primary, #29b24a);
		color: var(--color-primary, #29b24a);
	}

	.chip.selected {
		background: var(--color-primary, #29b24a);
		border-color: var(--color-primary, #29b24a);
		color: #fff;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
		gap: 28px;
	}

	.empty {
		padding: 60px 0;
		text-align: center;
		color: #6b7a72;
	}

	@media (max-width: 768px) {
		.shop {
			padding: 28px 0 50px;
		}

		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 18px;
		}
	}
</style>