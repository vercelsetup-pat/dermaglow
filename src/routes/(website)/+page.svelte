
<script lang="ts">
    import Image1 from '#lib/assets/image 16.png';
    import Image2 from '#lib/assets/image20.png';
    import Product1  from "#lib/assets/product1.png"
    import Product2 from "#lib/assets/product2.png";
    import Product4  from "#lib/assets/product4.png"
    import Product3 from "#lib/assets/product3.png"
    import Image3 from '#lib/assets/header.png';
    import {AwardOutline } from "flowbite-svelte-icons"
    import { Carousel } from "flowbite-svelte";
    import { fly } from 'svelte/transition';
import { onMount } from 'svelte';
    let activeIndex = $state(0);
    let direction = $state(1);
    const images = [
        { src: Image1, title: "Image 1" },
        { src: Image3, title: "Image 2" }
    ];

    const products = [
        {
            id: 1,
            name: "Botilium Fourth",
            category: "Professional Aesthetic Device",
            price: 120,
            image: Product1
        },
        {
            id: 2,
            name: "Botilium Fourth",
            category: "Professional Aesthetic Device",
            price: 120,
            image: Product2
        },
        {
            id: 3,
            name: "Botilium Fourth",
            category: "Professional Aesthetic Device",
            price: 120,
            image: Product3
        },
        {
            id: 4,
            name: "Botilium Fourth",
            category: "Professional Aesthetic Device",
            price: 120,
            image: Product4
        }
    ];

     let autoPlayTimer: ReturnType<typeof setInterval>;

    function nextProduct() {
        direction = 1;
        activeIndex = (activeIndex + 1) % products.length;
    }

    function previousProduct() {
        direction = -1;
        activeIndex = (activeIndex - 1 + products.length) % products.length;
    }

    function startAutoPlay() {
        clearInterval(autoPlayTimer);

        autoPlayTimer = setInterval(() => {
            direction = 1;
            activeIndex = (activeIndex + 1) % products.length;
        }, 5000);
    }

    function handleNavigation(action: 'next' | 'previous') {
        if (action === 'next') {
            nextProduct();
        } else {
            previousProduct();
        }

        startAutoPlay();
    }

    onMount(() => {
        startAutoPlay();

        return () => {
            clearInterval(autoPlayTimer);
        };
    });
</script>

<svelte:head>
    <title>DermaGlow | Advanced Aesthetic Solutions</title>

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
    />
</svelte:head>

<div class="relative  w-full overflow-hidden carousel-image mt-14 md:mt-6 lg:mt-8">
    <Carousel {images} duration={3900}>
        {#snippet slide({ index, Slide })}
            <div class="relative w-full ">
                <Slide image={images[index]} />
                <div class="absolute inset-0 bg-black/25 pointer-events-none"></div>
            </div>
        {/snippet}
    </Carousel>
</div>

<section class="w-full border-b border-gray-200 px-5 sm:px-8 lg:px-12 xl:px-16 py-16 md:py-24 lg:py-32">
    <div class="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] items-center gap-8 lg:gap-12 xl:gap-16">

        <!-- Heading and introduction: first on mobile -->
        <div class="order-1 lg:order-2 w-full min-w-0 text-center lg:text-left">
            <div class="heading-5 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-[#0278BD] font-semibold leading-tight">
                OUR VISION & MISSION
            </div>

            <p class="text-sm sm:text-base lg:text-lg text-[#767676] leading-relaxed mt-5 max-w-2xl mx-auto lg:mx-0">
                DermaGlow Aesthetics Ltd is a leading distributor
                of advanced medical aesthetic products in Nigeria.
                We partner with trusted professionals to deliver
                exceptional aesthetic solutions.
            </p>
        </div>

        <!-- Image: second on mobile, first on desktop -->
        <div class="order-2 lg:order-1 w-full flex justify-center">
            <img
                src={Image2}
                alt="Three girls"
                class="w-full max-w-[320px] sm:max-w-[420px] lg:max-w-full h-[380px] sm:h-[480px] lg:h-[580px] xl:h-[650px] object-cover rounded-t-[200px] sm:rounded-t-[280px] lg:rounded-t-[320px]"
            />
        </div>

        <!-- Feature cards and Explore button -->
        <div class="order-3 lg:order-3 w-full min-w-0 lg:col-start-2 space-y-5">

            <!-- Quality -->
            <div class="border border-gray-300 rounded-br-4xl p-5 sm:p-6 space-y-3">
                <AwardOutline class="shrink-0 h-9 w-9 sm:h-11 sm:w-11 text-[#0278BD]"/>
                <div class="font-bold text-lg sm:text-xl">Quality</div>

                <p class="text-sm sm:text-[15px] text-[#767676] leading-relaxed">
                    DermaGlow Aesthetics Ltd is a leading
                    distributor of advanced medical aesthetic
                    products. We partner with trusted
                    professionals.
                </p>
            </div>

            <!-- Excellence -->
            <div class="border border-gray-300 rounded-tl-4xl p-5 sm:p-6 space-y-3">
                <AwardOutline class="shrink-0 h-9 w-9 sm:h-11 sm:w-11 text-[#0278BD]"/>
                <div class="font-bold text-lg sm:text-xl">Excellence</div>

                <p class="text-sm sm:text-[15px] text-[#767676] leading-relaxed">
                    We are committed to delivering exceptional
                    products and outstanding customer
                    experiences.
                </p>
            </div>
        </div>
    </div>
</section>


<section class="w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-12 md:py-16">

    <div class="max-w-[1500px] mx-auto">

        <!-- SECTION HEADER -->
        <div class="flex items-center justify-between mb-8">

            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0278BD]">
                SHOP THE PRODUCTS
            </h2>

        </div>

        <!-- DESKTOP AND TABLET PRODUCT GRID -->
        <div class="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">

            {#each products as product (product.id)}

                <a
                    href="/shop"
                    class="group min-w-0"
                >

                    <!-- PRODUCT IMAGE -->
                    <div class="bg-[#F7F7F7] rounded-xl overflow-hidden aspect-square flex items-center justify-center p-5">

                        <img
                            src={product.image}
                            alt={product.name}
                            class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />

                    </div>

                    <!-- PRODUCT DETAILS -->
                    <div class="pt-3 space-y-1">

                        <h3 class="text-sm font-semibold text-gray-900">
                            {product.name}
                        </h3>

                        <p class="text-[10px] text-gray-400">
                            {product.category}
                        </p>

                        <p class="text-sm font-medium text-black pt-1">
                            ${product.price.toFixed(2)}
                        </p>

                    </div>

                </a>

            {/each}

        </div>

        <!-- MOBILE PRODUCT CAROUSEL -->
        <div class="sm:hidden">

            <!-- SLIDER -->
            <div class="overflow-hidden grid grid-cols-1">

                {#key activeIndex}

                    {@const product = products[activeIndex]}

                    <a
                        href="/shop"
                        class="group min-w-0 [grid-area:1/1]"
                        in:fly={{
                            x: direction * 90,
                            duration: 700,
                            opacity: 0
                        }}
                        out:fly={{
                            x: direction * -90,
                            duration: 700,
                            opacity: 0
                        }}
                    >

                        <!-- PRODUCT IMAGE -->
                        <div class="bg-[#F7F7F7] rounded-xl overflow-hidden aspect-square flex items-center justify-center p-6">

                            <img
                                src={product.image}
                                alt={product.name}
                                class="w-full h-full object-contain"
                            />

                        </div>

                        <!-- PRODUCT DETAILS -->
                        <div class="pt-4 space-y-1">

                            <h3 class="text-sm font-semibold text-gray-900">
                                {product.name}
                            </h3>

                            <p class="text-[10px] text-gray-400">
                                {product.category}
                            </p>

                            <p class="text-sm font-medium text-black pt-1">
                                ${product.price.toFixed(2)}
                            </p>

                        </div>

                    </a>

                {/key}

            </div>

            <!-- MOBILE NAVIGATION -->
            <div class="flex items-center justify-center gap-5 mt-8">

                <!-- PREVIOUS BUTTON -->
                <button
                    type="button"
                    onclick={() => handleNavigation('previous')}
                    aria-label="Previous product"
                    class="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-[#0278BD] hover:text-white hover:border-[#0278BD] transition-all duration-300 cursor-pointer"
                >

                    <svg
                        viewBox="0 0 24 24"
                        class="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    >
                        <path d="M15 18l-6-6 6-6"/>
                    </svg>

                </button>

                <!-- PRODUCT COUNTER -->
                <span class="text-xs text-gray-400 tabular-nums min-w-[35px] text-center">
                    {activeIndex + 1} / {products.length}
                </span>

                <!-- NEXT BUTTON -->
                <button
                    type="button"
                    onclick={() => handleNavigation('next')}
                    aria-label="Next product"
                    class="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-[#0278BD] transition-all duration-300 cursor-pointer"
                >

                    <svg
                        viewBox="0 0 24 24"
                        class="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    >
                        <path d="M9 18l6-6-6-6"/>
                    </svg>

                </button>

            </div>

        </div>

    </div>

</section>

<style>
    /* Mobile: show only the active product */
    .product-card {
        display: none;
    }

    .product-card.active {
        display: block;
    }

    /* Tablet and desktop: show all products */
    @media (min-width: 640px) {
        .product-card {
            display: block;
        }
    }
</style>


