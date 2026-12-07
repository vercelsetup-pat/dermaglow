<script lang="ts">
	import ProductCard from '#lib/components/website/ProductCard.svelte';

	let { data } = $props();
	import Image1 from '#lib/assets/header.png';
	import Image2 from "#lib/assets/image2.png";
	import Image4 from "#lib/assets/image4.png";
	import ImgPen from "#lib/assets/drpen.png";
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
<section class="wrap">
	<div class="hero">
		<img class="hero-img" src={Image1} alt="Aesthetic treatment in a clinic" />
		<div class="hero-text">
			<h1>Empowering Beauty Through Safe Solutions</h1>
			<p>
				Our core mission is to empower aesthetic professionals with safe, and effective solutions
				that enhance beauty.
			</p>
			<a href="/shop" class="btn">Shop Now</a>
		</div>
		<div class="hero-minis">
			<img src="/images/hero-product-1.png" alt="" />
			<img src="/images/hero-product-2.png" alt="" />
		</div>
	</div>
</section>

<!-- INTRO -->
<section class="wrap intro">
	<div class="intro-title">
		<h2>
			CRAFTED <span class="script">elegance</span><br />
			FUTURE FORMULA.
		</h2>
		<p>
			Our core mission is to empower aesthetic professionals with safe, and effective solutions
			that enhance beauty — solutions that enhance beauty.
		</p>
	</div>

	<div class="info info-right">
		<span class="info-icon" aria-hidden="true">⌕</span>
		<h3>FUTURE FORMULA.</h3>
		<p>Our core mission is to empower aesthetic professionals with safe, and effective solutions.</p>
	</div>

	<div class="info info-left">
		<span class="info-icon" aria-hidden="true">⌕</span>
		<h3>FUTURE FORMULA.</h3>
		<p>Our core mission is to empower aesthetic professionals with safe, and effective solutions.</p>
	</div>

	<img class="intro-img" src={Image2} alt="Three women with glowing skin" />
</section>

<!-- MAIN PRODUCTS -->
<section class="wrap products">
	<h2 class="section-title">Explore Our Main Products</h2>

	{#if data.featured.length > 0}
		<div class="grid">
			{#each data.featured.slice(0, 3) as product (product.id)}
				<ProductCard {product} />
			{/each}
		</div>
	{/if}
</section>

<!-- DR. PEN -->
<section class="wrap pen">
	<div class="pen-text">
		<h2>Dr. Pen</h2>
		<h3>Microneedling devices</h3>
		<p>
			Advanced skin rejuvenation designed for precision treatment. Stimulates collagen production,
			improves skin texture and reduces scars and fine lines.
		</p>
		<a href="/shop" class="btn">Buy Now</a>
	</div>
	<img src={ImgPen} alt="Dr. Pen microneedling device" />
</section>

<!-- ABOUT -->
<section class="wrap about">
	<img src={Image4} alt="Client receiving a facial treatment" />
	<div class="about-text">
		<h2>Who We Are?</h2>
		<p class="lead">
			DermaGlow Aesthetics Ltd is a leading distributor of advanced medical aesthetic products in
			Nigeria.
		</p>
		<p>
			We partner with trusted biocompatible manufacturers to deliver safe, high-quality, and
			results-driven solutions to clinics and professionals.
		</p>
		<h2>Our Mission</h2>
		<p>
			To empower aesthetic professionals with safe, effective, and innovative solutions that
			deliver real clinical results and build long-term success for our partners.
		</p>
	</div>
</section>

<style>
	:global(:root) {
		--blue: #0b72bd;
		--green: #29b24a;
		--ink: #4b5563;
		--soft: #f1f3f4;
	}

	.wrap {
		width: min(100% - 48px, 1100px);
		margin: 0 auto;
		font-family: 'Inter', system-ui, sans-serif;
		color: var(--ink);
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
	.hero {
		position: relative;
		margin-top: 20px;
		height: clamp(300px, 42vw, 440px);
		border-radius: 20px;
		overflow: hidden;
		color: #fff;
	}
	.hero-img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.hero::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(90deg, rgb(0 0 0 / 0.45), transparent 65%);
	}
	.hero-text {
		position: absolute;
		z-index: 1;
		left: clamp(24px, 6%, 64px);
		top: 50%;
		translate: 0 -50%;
		max-width: 340px;
	}
	.hero-text h1 {
		margin: 0 0 14px;
		font-size: clamp(24px, 3.4vw, 36px);
		line-height: 1.15;
		font-weight: 600;
	}
	.hero-text p {
		margin: 0 0 20px;
		font-size: 14px;
		line-height: 1.5;
	}
	.hero-minis {
		position: absolute;
		z-index: 1;
		right: 24px;
		bottom: 20px;
		display: flex;
		gap: 12px;
	}
	.hero-minis img {
		width: clamp(70px, 9vw, 110px);
		aspect-ratio: 3 / 4;
		object-fit: contain;
		padding: 8px;
		border-radius: 12px;
		background: #fff;
	}

	/* Intro */
	.intro {
		display: grid;
		grid-template-columns: 1fr minmax(0, 280px) 1fr;
		grid-template-areas:
			'title title right'
			'left  img   .';
		gap: 24px;
		align-items: center;
		padding: 64px 0;
	}
	.intro-title {
		grid-area: title;
	}
	.intro-title h2 {
		margin: 0 0 14px;
		font-size: clamp(36px, 6vw, 64px);
		line-height: 1;
		font-weight: 700;
		color: var(--blue);
	}
	.script {
		font-family: 'Allura', cursive;
		font-weight: 400;
		font-size: 0.8em;
		color: var(--green);
		margin-left: 8px;
	}
	.intro-title p {
		margin: 0;
		max-width: 52ch;
		font-size: 13px;
		line-height: 1.6;
	}
	.info {
		display: grid;
		justify-items: center;
		gap: 6px;
		padding: 22px 20px;
		border-radius: 16px;
		background: var(--soft);
		text-align: center;
	}
	.info-right {
		grid-area: right;
	}
	.info-left {
		grid-area: left;
		justify-self: end;
		max-width: 240px;
	}
	.info-icon {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: #fff;
		color: var(--green);
		font-size: 16px;
	}
	.info h3 {
		margin: 0;
		font-size: 11px;
		font-weight: 700;
		color: var(--blue);
	}
	.info p {
		margin: 0;
		font-size: 11px;
		line-height: 1.5;
	}
	.intro-img {
		grid-area: img;
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
		border-radius: 12px;
	}

	/* Products */
	.section-title {
		margin: 0 0 20px;
		font-size: 18px;
		font-weight: 600;
		color: var(--blue);
	}
	.products {
		padding-bottom: 56px;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 24px;
	}

	/* Dr. Pen */
	.pen {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: center;
		gap: 32px;
		padding: 40px 0 64px;
	}
	.pen-text h2 {
		margin: 0;
		font-family: 'Source Sans 3', sans-serif;
		font-size: clamp(36px, 5vw, 52px);
		font-weight: 700;
		color: var(--blue);
	}
	.pen-text h3 {
		margin: 0 0 12px;
		font-family: 'Source Sans 3', sans-serif;
		font-size: clamp(22px, 3vw, 30px);
		font-weight: 600;
		color: var(--green);
	}
	.pen-text p {
		margin: 0 0 20px;
		max-width: 44ch;
		font-size: 13px;
		line-height: 1.6;
	}
	.pen img {
		width: 100%;
		max-height: 260px;
		object-fit: contain;
	}

	/* About */
	.about {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) 1fr;
		align-items: center;
		gap: 36px;
		padding-bottom: 72px;
	}
	.about img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		border-radius: 20px;
	}
	.about-text h2 {
		margin: 0 0 8px;
		font-family: 'Source Sans 3', sans-serif;
		font-size: 24px;
		font-weight: 600;
		color: var(--green);
	}
	.about-text p {
		margin: 0 0 16px;
		max-width: 56ch;
		font-size: 12px;
		line-height: 1.6;
	}
	.about-text .lead {
		font-family: 'Source Sans 3', sans-serif;
		font-size: 15px;
		font-weight: 700;
		color: var(--blue);
	}

	@media (max-width: 768px) {
		.hero-minis {
			display: none;
		}
		.intro {
			grid-template-columns: 1fr;
			grid-template-areas: 'title' 'right' 'img' 'left';
			padding: 40px 0;
		}
		.info-left {
			justify-self: stretch;
			max-width: none;
		}
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 16px;
		}
		.pen,
		.about {
			grid-template-columns: 1fr;
		}
	}
</style>