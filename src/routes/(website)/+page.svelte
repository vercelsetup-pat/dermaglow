
<script lang="ts">
    import Image1 from '#lib/assets/header.png';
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
                <p>
                    To empower aesthetic professionals with safe, effective,
                    and innovative solutions that deliver real clinical
                    results, enhance patient confidence, and build
                    long-term success for our partners.
                </p>

                <div class="hero-actions">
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
                </div>
            </div>
        </div>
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
        height: clamp(480px, 48vw, 690px);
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
        background:
            linear-gradient(
                90deg,
                rgba(16, 31, 43, 0.76) 0%,
                rgba(16, 31, 43, 0.57) 30%,
                rgba(16, 31, 43, 0.20) 63%,
                rgba(16, 31, 43, 0.04) 100%
            );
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

    .hero-bottom-line {
        position: absolute;
        z-index: 2;
        bottom: 27px;
        left: clamp(30px, 8%, 125px);
        display: flex;
        align-items: center;
        gap: 14px;
        color: rgba(255, 255, 255, 0.78);
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 1.6px;
    }

    .hero-bottom-line .line {
        width: 38px;
        height: 1px;
        background: var(--green);
    }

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
