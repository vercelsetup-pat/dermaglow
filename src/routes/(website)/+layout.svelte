
<script lang="ts">
    import { navigating } from '$app/state';
    import Navbar from '#lib/components/website/Navbar.svelte';
    import Footer from '#lib/components/website/Footer.svelte';
    import Loader from '#lib/components/website/common/Loader.svelte';
    import '../../layout.css';

    let { children } = $props();

    let isNavigating = $derived(navigating.to !== null);
</script>

<div class="site">
    <Navbar />

    {#if isNavigating}
        <div class="page-loader">
            <Loader size={45} color="#29B24A" />
        </div>
    {/if}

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

    .page-loader {
        position: fixed;
        inset: 0;
        z-index: 998;
        display: flex;
        justify-content: center;
        align-items: center;
        background: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(2px);
    }
</style>
