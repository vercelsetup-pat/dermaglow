<script lang="ts">
	import type { Product } from '#lib/types.ts';

	type CardProduct = Pick<Product, 'id' | 'name' | 'price' | 'imageUrl'>;

	let { product }: { product: CardProduct } = $props();
</script>

<article class="card">
	<div class="image">
		{#if product.imageUrl}
			<img src={product.imageUrl} alt={product.name} loading="lazy" />
		{/if}
	</div>

	<div class="body">
		<h3>{product.name}</h3>
		<p class="price">${Number(product.price).toFixed(2)}</p>
	</div>
</article>

<style>
	.card {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	.image {
		aspect-ratio: 1 / 1;
		border-radius: 12px;
		background: #f4f9f5;
		overflow: hidden;
	}

	.image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	h3 {
		margin: 0 0 4px;
		font-size: 15px;
		font-weight: 500;
		color: #1f2a24;
	}

	.price {
		margin: 0;
		font-size: 15px;
		font-weight: 600;
		color: var(--color-primary, #29b24a);
	}
</style>