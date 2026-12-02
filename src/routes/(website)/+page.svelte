<script lang="ts">
	import ProductCard from '#lib/components/website/ProductCard.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Derma Glow | Skincare</title>
</svelte:head>

<section class="hero">
	<h1>Skincare that works with your skin</h1>
	<p>Gentle, effective products for a healthy glow.</p>
	<a href="/shop" class="hero-button">Shop all products</a>
</section>

{#if data.featured.length > 0}
	<section class="featured">
		<h2>Latest products</h2>

		<div class="grid">
			{#each data.featured as product (product.id)}
				<ProductCard {product} />
			{/each}
		</div>
	</section>
{/if}

<style>
	.hero {
		padding: 90px 5%;
		text-align: center;
		background: #f4f9f5;
	}

	.hero h1 {
		margin: 0 0 12px;
		font-size: clamp(30px, 5vw, 48px);
		font-weight: 600;
		color: #1f2a24;
	}

	.hero p {
		margin: 0 0 28px;
		font-size: 17px;
		color: #6b7a72;
	}

	.hero-button {
		display: inline-block;
		padding: 13px 30px;
		border-radius: 999px;
		background: var(--color-primary, #29b24a);
		color: #fff;
		font-size: 15px;
		font-weight: 500;
		text-decoration: none;
		transition: opacity 0.2s ease;
	}

	.hero-button:hover {
		opacity: 0.9;
	}

	.featured {
		width: min(100% - 10%, 1300px);
		margin: 0 auto;
		padding: 60px 0 70px;
	}

	.featured h2 {
		margin: 0 0 28px;
		font-size: 26px;
		font-weight: 600;
		color: #1f2a24;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
		gap: 28px;
	}

	@media (max-width: 768px) {
		.hero {
			padding: 60px 20px;
		}

		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 18px;
		}
	}
</style>