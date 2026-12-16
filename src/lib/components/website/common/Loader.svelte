
<script lang="ts">
    let {
        size = 40,
        color = '#0278BD'
    }: {
        size?: number;
        color?: string;
    } = $props();
</script>

<div class="loader-container" role="status" aria-label="Loading">
    <div
        class="spinner"
        style:width="{size}px"
        style:height="{size}px"
        style:border-top-color={color}
    ></div>
    <span class="sr-only">Loading...</span>
</div>

<style>
    .loader-container {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        padding: 20px;
    }

    .spinner {
        border: 4px solid #e5e7eb;
        border-top-color: #0278BD;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
    }

    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }
</style>
