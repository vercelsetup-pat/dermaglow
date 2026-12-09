<script lang="ts">
	import ProductCard from '#lib/components/website/ProductCard.svelte';

	let { data } = $props();
	import Image1 from '#lib/assets/header.png';
</script>

<svelte:head>
	<title>DermaGlow | Advanced Aesthetic Solutions</title>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Allura&family=Source+Sans+3:wght@400;600;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<!-- HERO -->
<section class="hero-section">
    <div class="hero">
        <img
            class="hero-img"
            src={Image1}
            alt="Professional aesthetic treatment in a clinic"
        />

        <div class="hero-overlay"></div>

        <div class="hero-content">
            <div class="hero-heading">
                <h1>
                    Empowering<br />
                    Beauty Through<br />
                    Safe Solutions
                </h1>

                <p>
                    To empower aesthetic professionals with safe,
                    effective, and innovative solutions that deliver
                    real clinical results, enhance patient confidence,
                    and build long-term success for our partners.
                </p>

                <a href="/shop" class="btn">Shop Now</a>
            </div>
        </div>
    </div>
</section>

<style>
	:global(:root) {
		--blue: #0b72bd;
		--green: #29b24a;
		--ink: #4b5563;
		--soft: #f1f3f4;
	}

	.btn {
		display: inline-block;
		padding: 10px 28px;
		border-radius: 999px;
		background: var(--green);
		color: #fff;
		font-size: 14px;
		font-weight: 600;
		text-decoration: none;
		transition: opacity 0.2s ease;
	}
	.btn:hover {
		opacity: 0.88;
	}
	.btn:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 3px;
	}

	/* Hero */
	
	/* HERO */
	.hero {
		position: relative;
		width: 100%;
		height: clamp(310px, 35vw, 700px);
		overflow: hidden;
		color: #fff;
		background: #dce3e9;
		isolation: isolate;
	}

	.hero-section {
		width: 100%;
		margin: 0;
		padding: 0;
	}

	.hero-img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 43%;
		z-index: -2;
	}

	.hero-overlay {
		position: absolute;
		inset: 0;
		z-index: -1;
		background: rgba(35, 45, 55, 0.17);
		pointer-events: none;
	}
	/* Soft overlay */
	.hero::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;

		background: linear-gradient(
			90deg,
			rgb(20 35 48 / 0.32) 0%,
			rgb(20 35 48 / 0.08) 60%,
			rgb(20 35 48 / 0.16) 100%
		);

		pointer-events: none;
	}
	/* Navigation */

	/* Hero content */
	.hero-content {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		padding: 0 7%;
		z-index: 1;
	}

	.hero-heading {
		max-width: 440px;
	}


	.hero-heading h1 {
		margin: 0 0 18px;
		font-size: clamp(28px, 3.3vw, 44px);
		line-height: 1.18;
		font-weight: 650;
		letter-spacing: -0.7px;
		color: #fff;
	}

	.hero-heading p {
		max-width: 370px;
		margin: 0 0 20px;
		font-size: 13px;
		line-height: 1.6;
		font-weight: 400;
		color: #fff;
	}

	.hero-heading .btn {
		display: inline-block;
		padding: 11px 30px;
		border-radius: 999px;
		background: #29b24a;
		color: #fff;
		font-size: 13px;
		font-weight: 600;
		text-decoration: none;
		transition: background 0.2s ease, transform 0.2s ease;
	}

	.hero-heading .btn:hover {
		background: #219a3e;
		transform: translateY(-2px);
	}

	/* Mobile */
	@media (max-width: 768px) {
		.hero {
			height: auto;
			aspect-ratio: 1.22 / 1;
		}

		.hero-img {
			object-position: 59% center;
		}

		.hero-overlay {
			background: rgba(35, 45, 55, 0.22);
		}

		.hero-content {
			align-items: center;
			padding: 0 7%;
		}

		.hero-heading {
			max-width: 65%;
		}

		.hero-heading h1 {
			font-size: clamp(19px, 4.6vw, 28px);
			line-height: 1.18;
			margin-bottom: 12px;
		}

		.hero-heading p {
			font-size: 9px;
			line-height: 1.45;
			margin-bottom: 12px;
		}

		.hero-heading .btn {
			padding: 8px 20px;
			font-size: 10px;
		}
	}
	/* Very small screens */
	@media (max-width: 380px) {
		.hero-heading {
			max-width: 72%;
		}

		.hero-heading h1 {
			font-size: 19px;
		}

		.hero-heading p {
			font-size: 8px;
		}
	}
</style>