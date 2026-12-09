
<script lang="ts">
    import Image1 from '#lib/assets/image 16.png';
    import Image2 from '#lib/assets/image20.png';
    import {AwardOutline } from "flowbite-svelte-icons"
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

<section class="hero-section">
    <div class="hero">
        <img class="hero-img" src={Image1} alt="Professional facial treatment in an aesthetic clinic"fetchpriority="high"/>
        <div class="hero-overlay"></div>
        <div class="hero-content">
            <div class="hero-heading">
                <h1>Empowering Beauty <span>Through Safe Solutions</span></h1>
                <!-- <p>
                    To empower aesthetic professionals with safe, effective,
                    and innovative solutions that deliver real clinical
                    results, enhance patient confidence, and build
                    long-term success for our partners.
                </p> -->

                <!-- <div class="hero-actions">
                    <a href="/shop" class="btn">
                        Explore Products
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M5 12h14" />
                            <path d="m13 6 6 6-6 6" />
                        </svg>
                    </a>
                </div> -->
            </div>
        </div>
    </div>
</section>


<section class="w-full border-b border-gray-200 px-5 sm:px-8 lg:px-12 xl:px-16 py-16 md:py-24 lg:py-32">
    <div class="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] items-center gap-10 lg:gap-12 xl:gap-16">
        <!-- Image -->
        <div class="w-full flex justify-center">
            <img
                src={Image2}
                alt="Three girls"
                class="w-full max-w-[320px] sm:max-w-[420px] lg:max-w-full h-[380px] sm:h-[480px] lg:h-[580px] xl:h-[650px] object-cover rounded-t-[200px] sm:rounded-t-[280px] lg:rounded-t-[320px]"
            />
        </div>
        <!-- Content -->
        <div class="about dermaglow w-full min-w-0">
            <div class="heading-5 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-[#0278BD] font-semibold leading-tight">
                OUR VISION & MISSION
            </div>

            <p class="text-base sm:text-lg lg:text-xl xl:text-2xl text-[#767676] leading-relaxed mt-5">
                DermaGlow Aesthetics Ltd is a leading distributor
                of advanced medical aesthetic products in Nigeria.
                We partner with trusted professionals to deliver
                exceptional aesthetic solutions.
            </p>

            <!-- Feature Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mt-8">
                <!-- Card 1 -->
                <div class="border border-gray-300 rounded-tl-4xl rounded-br-4xl p-5 sm:p-6 space-y-3">
                    <AwardOutline class="shrink-0 h-9 w-9 sm:h-11 sm:w-11 text-[#0278BD]"/>
                    <div class="font-bold text-lg sm:text-xl"> Quality</div>

                    <p class="text-sm sm:text-[15px] text-[#767676] leading-relaxed">
                        DermaGlow Aesthetics Ltd is a leading
                        distributor of advanced medical aesthetic
                        products. We partner with trusted
                        professionals.
                    </p>
                </div>

                <div class="border border-gray-300 rounded-bl-4xl rounded-tr-4xl p-5 sm:p-6 space-y-3">
                    <AwardOutline class="shrink-0 h-9 w-9 sm:h-11 sm:w-11 text-[#0278BD]"/>
                    <div class="font-bold text-lg sm:text-xl">Innovation</div>
                    <p class="text-sm sm:text-[15px] text-[#767676] leading-relaxed">
                        We bring innovative aesthetic technologies
                        and advanced solutions to professionals
                        and their clients.
                    </p>
                </div>
                <!-- Card 3 -->
                <div class="border border-gray-300 rounded-tl-4xl rounded-br-4xl p-5 sm:p-6 space-y-3">
                    <AwardOutline class="shrink-0 h-9 w-9 sm:h-11 sm:w-11 text-[#0278BD]"/>
                    <div class="font-bold text-lg sm:text-xl">Excellence</div>
                    <p class="text-sm sm:text-[15px] text-[#767676] leading-relaxed">
                        We are committed to delivering exceptional
                        products and outstanding customer
                        experiences.
                    </p>
                </div>
                <!-- Card 4 -->
                <div class="border border-gray-300 rounded-bl-4xl rounded-tr-4xl p-5 sm:p-6 space-y-3">
                    <AwardOutline class="shrink-0 h-9 w-9 sm:h-11 sm:w-11 text-[#0278BD]"/>
                    <div class="font-bold text-lg sm:text-xl">Trust</div>
                    <p class="text-sm sm:text-[15px] text-[#767676] leading-relaxed">
                        We build lasting relationships through
                        reliability, professionalism and
                        trusted partnerships.
                    </p>
                </div>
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

<style>
    :global(:root) {
        --blue: #0b72bd;
        --green: #29b24a;
        --ink: #263b4a;
    }

    .hero-section {
        width: 100%;
        margin: 0;
        padding: 0;
    }

    .hero {
        position: relative;
        width: 100%;
        height: clamp(600px, 90vw, 900px);
        overflow: hidden;
        isolation: isolate;
        background: #64717b;
        color: #fff;
    }

    .hero-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 43%;
        z-index: 0;
    }

    .hero-overlay {
        position: absolute;
        inset: 0;
        z-index: 1;
        
        pointer-events: none;
    }

    /* Content */

    .hero-content {
        position: relative;
        z-index: 2;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        padding: 0 clamp(30px, 8%, 125px);
    }

    .hero-heading {
        width: min(540px, 48%);
    }

    .hero-heading h1 {
        margin: 0 0 23px;
        font-size: clamp(38px, 4.3vw, 59px);
        line-height: 1.12;
        font-weight: 700;
        letter-spacing: -1.8px;
        color: #fff;
    }

    .hero-heading h1 span {
        display: block;
    }

    .hero-heading p {
        max-width: 455px;
        margin: 0 0 30px;
        font-size: 15px;
        line-height: 1.8;
        font-weight: 400;
        letter-spacing: 0.1px;
        color: rgba(255, 255, 255, 0.91);
    }

    /* CTA */

    .hero-actions {
        display: flex;
        align-items: center;
    }

    .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 13px;
        min-height: 50px;
        padding: 0 29px;
        border-radius: 50px;
        background: var(--green);
        color: #fff;
        font-size: 14px;
        font-weight: 650;
        text-decoration: none;
        transition:
            background 0.25s ease,
            transform 0.25s ease,
            box-shadow 0.25s ease;
        box-shadow: 0 8px 25px rgba(41, 178, 74, 0.18);
    }

    .btn svg {
        width: 17px;
        height: 17px;
        transition: transform 0.25s ease;
    }

    .btn:hover {
        background: #219b3e;
        transform: translateY(-3px);
        box-shadow: 0 12px 28px rgba(41, 178, 74, 0.27);
    }

    .btn:hover svg {
        transform: translateX(4px);
    }

    .btn:focus-visible {
        outline: 3px solid white;
        outline-offset: 4px;
    }

    /* Bottom detail */

 

    /* Tablet */

    @media (max-width: 1024px) {
        .hero {
            height: 560px;
        }

        .hero-heading {
            width: 55%;
        }

        .hero-heading h1 {
            font-size: clamp(36px, 5vw, 48px);
        }

        .hero-content {
            padding: 0 6%;
        }
    }

    /* Mobile */

    @media (max-width: 768px) {
        .hero {
            height: auto;
            min-height: 0;
            aspect-ratio: 1.08 / 1;
        }

        .hero-img {
            object-position: 59% center;
        }

        .hero-overlay {
            background:
                linear-gradient(
                    90deg,
                    rgba(16, 31, 43, 0.67) 0%,
                    rgba(16, 31, 43, 0.48) 48%,
                    rgba(16, 31, 43, 0.12) 100%
                ),
                linear-gradient(
                    0deg,
                    rgba(16, 31, 43, 0.12),
                    transparent 55%
                );
        }

        .hero-content {
            align-items: center;
            padding: 0 7%;
        }

        .hero-heading {
            width: 75%;
            max-width: 420px;
        }

        .hero-heading h1 {
            font-size: clamp(27px, 5.3vw, 39px);
            line-height: 1.15;
            letter-spacing: -0.8px;
            margin-bottom: 15px;
        }

        .hero-heading p {
            max-width: 340px;
            font-size: clamp(12px, 2.3vw, 14px);
            line-height: 1.55;
            margin-bottom: 21px;
        }

        .btn {
            min-height: 44px;
            padding: 0 23px;
            font-size: 12px;
            gap: 9px;
        }

        .btn svg {
            width: 15px;
            height: 15px;
        }
    }

    /* Small phones */

    @media (max-width: 380px) {
        .hero {
            aspect-ratio: 0.98 / 1;
        }

        .hero-heading {
            width: 80%;
        }

        .hero-heading h1 {
            font-size: 26px;
        }

        .hero-heading p {
            font-size: 11.5px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .btn,
        .btn svg {
            transition: none;
        }
    }
</style>
