
<script lang="ts">
    import Image1 from '#lib/assets/image 16.png';
    import Image2 from '#lib/assets/image20.png';
     import Image3 from '#lib/assets/header.png';
    import {AwardOutline } from "flowbite-svelte-icons"
    import { Carousel } from "flowbite-svelte";
    
    const images = [
        { src: Image1, title: "Image 1" },
        { src: Image3, title: "Image 2" }
    ];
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

<div class="relative w-full overflow-hidden carousel-image">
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

            <!-- Explore -->
            <div class="flex justify-center lg:justify-start">
                <button class="border border-green-500 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300 py-3 px-7 rounded-full font-semibold w-fit">
                    Explore
                </button>
            </div>
        </div>
    </div>
</section>


<!-- SHOP PRODUCTS SECTION -->
<section class="w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-16 md:py-24 lg:py-32">
    <div class="max-w-[1500px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div class="heading-5 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-[#0278BD] font-semibold">SHOP THE PRODUCTS</div>
        <button class="border border-green-500 text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300 py-3 px-7 rounded-full font-semibold w-fit">
            Explore
        </button>
    </div>
</section>



