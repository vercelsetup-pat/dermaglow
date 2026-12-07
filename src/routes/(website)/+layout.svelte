<script lang="ts">
	import Navbar from '#lib/components/website/Navbar.svelte';
	import Footer from '#lib/components/website/Footer.svelte';
	import '../../layout.css'
	let { children } = $props();
</script>

<div class="site">
	<Navbar />

	<main class="site-main">
		{@render children()}
	</main>

	<Footer />
</div>

<style>
	.site {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
	}

	.site-main {
		flex: 1;
	}
</style>