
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
    import DrPenImage from '#lib/assets/drpen.png'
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

<!--Hero Caoursel Section-->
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

<!--Who we are-->


<section class="relative w-full overflow-hidden bg-white border-b border-gray-100">
    <div class="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-16 sm:py-20 lg:py-28">
        <div class="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16 xl:gap-24">

            <!-- LEFT COLUMN: INTRODUCTION, MOBILE IMAGE, VISION & MISSION -->
            <div class="order-1 w-full min-w-0">

                <!-- Eyebrow -->
                <div class="flex items-center gap-3 mb-5">
                    <span class="w-9 h-[2px] bg-[#29B24A]"></span>
                    <span class="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#29B24A]">
                        About DermaGlow
                    </span>
                </div>

                <!-- Heading -->
                <h2 class="text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-bold tracking-tight text-gray-950 leading-[1.15]">
                    Empowering Beauty
                    <span class="block text-[#0278BD] mt-2">Through Innovation.</span>
                </h2>

                <!-- Introduction -->
                <div class="mt-6 space-y-4 max-w-2xl">
                    <p class="text-sm sm:text-base text-gray-500 leading-[1.9]">
                        DermaGlow Aesthetics Ltd is a distributor of advanced medical aesthetic products, partnering with trusted international manufacturers to bring innovative solutions to aesthetic professionals.
                    </p>
                    <p class="text-sm sm:text-base text-gray-500 leading-[1.9]">
                        Beyond supplying products, we support clinics and professionals with quality solutions designed to enhance their services and support their growth.
                    </p>
                </div>

                <!-- IMAGE: SHOWN HERE ON MOBILE, IN RIGHT COLUMN ON DESKTOP -->
                <div class="lg:hidden mt-8 sm:mt-10">
                    <div class="relative w-full max-w-[520px] mx-auto">
                        <div class="absolute inset-[8%] rounded-full bg-[#0278BD]/[0.055]"></div>
                        <div class="absolute inset-[2%] rounded-full border border-[#0278BD]/20"></div>
                        <div class="absolute inset-[16%] rounded-full border border-[#29B24A]/30"></div>

                        <div class="relative z-10 flex justify-center items-center py-7">
                            <img
                                src={Image2}
                                alt="DermaGlow aesthetic professionals"
                                class="w-[82%] sm:w-[76%] h-[320px] sm:h-[420px] object-cover rounded-t-[200px] sm:rounded-t-[240px] rounded-b-2xl shadow-[0_20px_60px_rgba(2,120,189,0.10)]"
                                loading="lazy"
                            />
                        </div>

                        <div class="absolute z-20 bottom-8 sm:bottom-10 left-0 sm:left-2 bg-white rounded-2xl shadow-xl border border-gray-100 px-3 sm:px-5 py-3 sm:py-4 flex items-center gap-3">
                            <div class="w-10 h-10 rounded-full bg-[#29B24A]/10 flex items-center justify-center shrink-0">
                                <svg class="w-5 h-5 text-[#29B24A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5L12 3Z"/>
                                </svg>
                            </div>
                            <div>
                                <p class="text-xs sm:text-sm font-bold text-gray-900">Advancing Aesthetics</p>
                                <p class="text-[11px] sm:text-xs text-gray-400 mt-1">Innovation & Excellence</p>
                            </div>
                        </div>

                        <span class="absolute top-10 right-[12%] w-3.5 h-3.5 bg-[#29B24A] rounded-full shadow-lg shadow-[#29B24A]/20"></span>
                        <span class="absolute bottom-16 right-[5%] w-3 h-3 bg-[#0278BD] rounded-full"></span>
                    </div>
                </div>

                <!-- VISION & MISSION -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-9">

                    <!-- Vision -->
                    <div class="group relative overflow-hidden border border-gray-200 rounded-2xl p-5 sm:p-6 hover:border-[#0278BD]/40 hover:shadow-[0_12px_35px_rgba(2,120,189,0.08)] hover:-translate-y-1 transition-all duration-300">
                        <div class="flex items-center justify-between mb-5">
                            <div class="w-11 h-11 rounded-xl bg-[#0278BD]/10 flex items-center justify-center">
                                <svg class="w-5 h-5 text-[#0278BD]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>
                                    <circle cx="12" cy="12" r="3"/>
                                </svg>
                            </div>
                            <span class="text-xs font-semibold tracking-widest text-gray-300">01</span>
                        </div>
                        <h3 class="text-lg font-bold text-gray-900 mb-3">Our Vision</h3>
                        <p class="text-sm text-gray-500 leading-relaxed">
                            To become a trusted partner in advancing aesthetic care through innovation, quality, and excellence.
                        </p>
                        <div class="absolute bottom-0 left-0 w-0 h-[3px] bg-[#0278BD] group-hover:w-full transition-all duration-500"></div>
                    </div>

                    <!-- Mission -->
                    <div class="group relative overflow-hidden border border-gray-200 rounded-2xl p-5 sm:p-6 hover:border-[#29B24A]/40 hover:shadow-[0_12px_35px_rgba(41,178,74,0.08)] hover:-translate-y-1 transition-all duration-300">
                        <div class="flex items-center justify-between mb-5">
                            <div class="w-11 h-11 rounded-xl bg-[#29B24A]/10 flex items-center justify-center">
                                <svg class="w-5 h-5 text-[#29B24A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="9"/>
                                    <circle cx="12" cy="12" r="5"/>
                                    <circle cx="12" cy="12" r="1"/>
                                </svg>
                            </div>
                            <span class="text-xs font-semibold tracking-widest text-gray-300">02</span>
                        </div>
                        <h3 class="text-lg font-bold text-gray-900 mb-3">Our Mission</h3>
                        <p class="text-sm text-gray-500 leading-relaxed">
                            To empower aesthetic professionals with reliable, effective, and innovative solutions that support better patient experiences and long-term growth.
                        </p>
                        <div class="absolute bottom-0 left-0 w-0 h-[3px] bg-[#29B24A] group-hover:w-full transition-all duration-500"></div>
                    </div>
                </div>

               
            </div>

            <!-- RIGHT COLUMN: IMAGE ON DESKTOP -->
            <div class="hidden lg:block relative order-2 w-full max-w-[570px] mx-auto lg:mx-0">
                <div class="absolute inset-[8%] rounded-full bg-[#0278BD]/[0.055]"></div>
                <div class="absolute inset-[2%] rounded-full border border-[#0278BD]/20"></div>
                <div class="absolute inset-[16%] rounded-full border border-[#29B24A]/30"></div>

                <div class="relative z-10 flex justify-center items-center py-8">
                    <img
                        src={Image2}
                        alt="DermaGlow aesthetic professionals"
                        class="w-[76%] h-[540px] object-cover rounded-t-[260px] rounded-b-2xl shadow-[0_20px_60px_rgba(2,120,189,0.10)]"
                        loading="lazy"
                    />
                </div>

                <div class="absolute z-20 bottom-12 left-0 lg:-left-5 bg-white rounded-2xl shadow-xl border border-gray-100 px-5 py-4 flex items-center gap-3">
                    <div class="w-11 h-11 rounded-full bg-[#29B24A]/10 flex items-center justify-center shrink-0">
                        <svg class="w-6 h-6 text-[#29B24A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5L12 3Z"/>
                        </svg>
                    </div>
                    <div>
                        <p class="text-sm font-bold text-gray-900">Advancing Aesthetics</p>
                        <p class="text-xs text-gray-400 mt-1">Innovation & Excellence</p>
                    </div>
                </div>

                <span class="absolute top-12 right-[12%] w-4 h-4 bg-[#29B24A] rounded-full shadow-lg shadow-[#29B24A]/20"></span>
                <span class="absolute bottom-20 right-[5%] w-3 h-3 bg-[#0278BD] rounded-full"></span>
            </div>

        </div>
    </div>
</section>




<!--Shop The product-->
<section class="w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-12 md:py-16">
    <div class="max-w-[1500px] mx-auto">

        <!-- SECTION HEADER -->
        <div class="flex items-center justify-between mb-8">
            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0278BD]">SHOP THE PRODUCTS</h2>
        </div>

        <!-- DESKTOP AND TABLET PRODUCT GRID -->
        <div class="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {#each products as product (product.id)}

                <a href="/shop" class="group min-w-0">
                    <div class="bg-[#F7F7F7] rounded-xl overflow-hidden aspect-square flex items-center justify-center p-5">
                        <img src={product.image} alt={product.name} class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"/>
                    </div>

                    <!-- PRODUCT DETAILS -->
                    <div class="pt-3 space-y-1">
                        <h3 class="text-sm font-semibold text-gray-900">{product.name}</h3>
                        <p class="text-[10px] text-gray-400"> {product.category}</p>
                        <p class="text-sm font-medium text-black pt-1">${product.price.toFixed(2)}</p>
                    </div>
                </a>
            {/each}
        </div>

        <!-- MOBILE PRODUCT CAROUSEL -->
        <div class="sm:hidden">
            <div class="overflow-hidden grid grid-cols-1">
                {#key activeIndex}
                    {@const product = products[activeIndex]}

                    <a href="/shop" class="group min-w-0 [grid-area:1/1]"
                        in:fly={{ x: direction * 90, duration: 700, opacity: 0}}
                        out:fly={{x: direction * -90,duration: 700,opacity: 0 }} >

                        <!-- PRODUCT IMAGE -->
                        <div class="bg-[#F7F7F7] rounded-xl overflow-hidden aspect-square flex items-center justify-center p-6">
                            <img src={product.image} alt={product.name} class="w-full h-full object-contain"/>
                        </div>

                        <!-- PRODUCT DETAILS -->
                        <div class="pt-4 space-y-1">
                            <h3 class="text-sm font-semibold text-gray-900">{product.name}</h3>
                            <p class="text-[10px] text-gray-400">{product.category} </p>
                            <p class="text-sm font-medium text-black pt-1"> ${product.price.toFixed(2)}</p>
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

<!--Dr. pen product-->
<section class="relative w-full overflow-hidden bg-white border-t border-gray-100">

    <div class="relative max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16
                py-16 sm:py-20 lg:py-24">

        <div class="grid grid-cols-1 lg:grid-cols-2 items-center
                    gap-10 lg:gap-16 xl:gap-24">

            <!-- LEFT CONTENT -->
            <div class="relative z-10 order-1 max-w-2xl">

                <!-- Eyebrow -->
                <div class="flex items-center gap-3 mb-6">
                    <span class="w-9 h-[2px] bg-[#29B24A]"></span>
                    <span class="text-xs sm:text-sm font-semibold
                                 tracking-[0.22em] text-[#29B24A] uppercase">
                        Professional Aesthetic Devices
                    </span>
                </div>

                <!-- Heading -->
                <h2 class="text-3xl sm:text-4xl lg:text-5xl
                           xl:text-[58px] font-bold leading-[1.12]
                           tracking-tight text-gray-950">

                    DR. PEN DEVICES

                    <span class="block text-[#0278BD] mt-2">
                        MICRONEEDLING
                    </span>
                </h2>

                <!-- Description -->
                <p class="mt-6 text-sm sm:text-base lg:text-lg
                          text-gray-500 leading-relaxed max-w-xl">
                    Discover advanced microneedling technology designed
                    for precision treatments. Support collagen production,
                    improve skin texture, and address the appearance of
                    scars and fine lines.
                </p>

                <!-- Feature highlights -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

                    <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-full bg-[#0278BD]/10
                                    flex items-center justify-center shrink-0">
                            <svg class="w-4 h-4 text-[#0278BD]"
                                 viewBox="0 0 24 24" fill="none"
                                 stroke="currentColor" stroke-width="2">
                                <path d="M5 12l4 4L19 6"/>
                            </svg>
                        </div>
                        <span class="text-sm font-medium text-gray-700">
                            Precision Treatment
                        </span>
                    </div>

                    <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-full bg-[#29B24A]/10
                                    flex items-center justify-center shrink-0">
                            <svg class="w-4 h-4 text-[#29B24A]"
                                 viewBox="0 0 24 24" fill="none"
                                 stroke="currentColor" stroke-width="2">
                                <path d="M5 12l4 4L19 6"/>
                            </svg>
                        </div>
                        <span class="text-sm font-medium text-gray-700">
                            Professional Device
                        </span>
                    </div>

                </div>

                <!-- CTA -->
                <div class="mt-9">
                    <a href="/shop"
                       class="inline-flex items-center justify-center gap-4
                              bg-[#29B24A] hover:bg-[#239c3d]
                              text-white font-semibold text-sm sm:text-base
                              px-8 py-4 rounded-full
                              shadow-[0_8px_24px_rgba(41,178,74,0.18)]
                              hover:shadow-[0_10px_28px_rgba(41,178,74,0.28)]
                              hover:-translate-y-1
                              transition-all duration-300">

                        Explore Devices

                        <svg class="w-5 h-5 transition-transform duration-300
                                    group-hover:translate-x-1"
                             viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M13 6l6 6-6 6"/>
                        </svg>
                    </a>
                </div>

            </div>

            <!-- RIGHT PRODUCT IMAGE -->
            <div class="relative order-2 w-full flex items-center
                        justify-center min-w-0">

                <!-- Decorative background -->
                <div class="absolute w-[75%] aspect-square
                            rounded-full bg-[#0278BD]/[0.045]">
                </div>

                <div class="absolute w-[58%] aspect-square
                            rounded-full border border-[#29B24A]/20">
                </div>

                <!-- Green accent -->
                <div class="absolute top-[15%] right-[12%]
                            w-4 h-4 rounded-full bg-[#29B24A]/70">
                </div>

                <!-- Blue accent -->
                <div class="absolute bottom-[17%] left-[12%]
                            w-3 h-3 rounded-full bg-[#0278BD]/60">
                </div>

                <!-- Product -->
                <img
                    src={DrPenImage}
                    alt="Dr. Pen professional microneedling device"
                    class="relative z-10 w-full max-w-[420px]
                           sm:max-w-[500px] lg:max-w-[560px]
                           h-[280px] sm:h-[380px] lg:h-[460px]
                           object-contain
                           hover:scale-[1.03]
                           transition-transform duration-700"
                    loading="lazy"
                />

            </div>

        </div>

    </div>
</section>





