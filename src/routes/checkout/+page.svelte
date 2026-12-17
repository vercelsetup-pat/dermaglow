
<script lang="ts">
    import { goto } from '$app/navigation';
    import { cartItems, clearCart } from '#lib/components/website/cart.svelte.ts';

    type PaymentMethod = 'manual_bank_transfer';

    type CheckoutForm = {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        country: string;
        address: string;
        apartment: string;
        city: string;
        postalCode: string;
        deliveryNotes: string;
        paymentMethod: PaymentMethod;
    };

    let form = $state<CheckoutForm>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        country: 'Lebanon',
        address: '',
        apartment: '',
        city: '',
        postalCode: '',
        deliveryNotes: '',
        paymentMethod: 'manual_bank_transfer'
    });

    let submitted = $state(false);
    let submitting = $state(false);
    let submitError = $state('');

    let subtotal = $derived(
        cartItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        )
    );

    let totalItems = $derived(
        cartItems.reduce((sum, item) => sum + item.quantity, 0)
    );

async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    if (cartItems.length === 0 || submitting) {
        return;
    }

    submitting = true;
    submitError = '';

    try {
        const order = {
            customer: {
                firstName: form.firstName.trim(),
                lastName: form.lastName.trim(),
                email: form.email.trim(),
                phone: form.phone.trim()
            },

            delivery: {
                country: form.country,
                address: form.address.trim(),
                apartment: form.apartment.trim() || null,
                city: form.city.trim(),
                postalCode: form.postalCode.trim() || null,
                notes: form.deliveryNotes.trim() || null
            },

            items: cartItems.map((item) => ({
                productId: item.productId,
                name: item.name,
                imageUrl: item.imageUrl,
                unitPrice: item.price,
                quantity: item.quantity,
                lineTotal: item.price * item.quantity
            }))
        };

        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(order)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || 'Unable to submit your order.'
            );
        }

        console.log(
            'DERMA GLOW - ORDER CREATED:',
            result.data
        );

        // Clear cart only after successful database insertion
        clearCart();

        submitted = true;

    } catch (error) {
        console.error('CHECKOUT ERROR:', error);

        submitError =
            error instanceof Error
                ? error.message
                : 'Something went wrong. Please try again.';

    } finally {
        submitting = false;
    }
}


    function returnToShop() {
        goto('/');
    }
</script>

<svelte:head>
    <title>Checkout | Derma Glow</title>
    <meta
        name="description"
        content="Complete your Derma Glow order."
    />
</svelte:head>

{#if submitted}
    <main class="confirmation-page">
        <div class="confirmation-card">
            <div class="success-icon">
                <svg viewBox="0 0 24 24" fill="none">
                    <path
                        d="m5 12 4 4L19 6"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
            </div>

            <span class="eyebrow">ORDER RECEIVED</span>

            <h1>Thank you for your order!</h1>

            <p>
                Your order information has been submitted.
                Our team will contact you to confirm your order
                and arrange the payment transfer.
            </p>

            <div class="confirmation-info">
                <strong>What's next?</strong>
                <span>
                    Please keep your phone available.
                    Our team will contact you with the payment details.
                </span>
            </div>

            <button class="primary-button" onclick={returnToShop}>
                Continue Shopping
            </button>
        </div>
    </main>
{:else}
    <main class="checkout-page">
        <div class="checkout-container">

            <div class="checkout-heading">
                <a href="/" class="back-link">
                    <span>←</span> Continue Shopping
                </a>

                <span class="eyebrow">DERMA GLOW</span>

                <h1>Checkout</h1>

                <p>Complete your information to place your order.</p>
            </div>

            {#if cartItems.length === 0}
                <div class="empty-checkout">
                    <h2>Your cart is empty</h2>
                    <p>Add some products before proceeding to checkout.</p>

                    <button class="primary-button" onclick={returnToShop}>
                        Explore Products
                    </button>
                </div>
            {:else}
                <form onsubmit={handleSubmit}>
                    <div class="checkout-layout">

                        <!-- CUSTOMER INFORMATION -->
                        <div class="checkout-main">
                            {#if submitError}
                                <div class="submit-error" role="alert">
                                    {submitError}
                                </div>
                            {/if}
                            <section class="checkout-section">
                                <div class="section-heading">
                                    <span class="section-number">01</span>
                                    <div>
                                        <h2>Contact Information</h2>
                                        <p>How can we reach you?</p>
                                    </div>
                                </div>

                                <div class="form-grid">
                                    <div class="form-group">
                                        <label for="firstName">
                                            First Name *
                                        </label>
                                        <input
                                            id="firstName"
                                            name="firstName"
                                            type="text"
                                            placeholder="First name"
                                            autocomplete="given-name"
                                            required
                                            bind:value={form.firstName}
                                        />
                                    </div>

                                    <div class="form-group">
                                        <label for="lastName">
                                            Last Name *
                                        </label>
                                        <input
                                            id="lastName"
                                            name="lastName"
                                            type="text"
                                            placeholder="Last name"
                                            autocomplete="family-name"
                                            required
                                            bind:value={form.lastName}
                                        />
                                    </div>

                                    <div class="form-group full-width">
                                        <label for="email">
                                            Email Address *
                                        </label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="example@email.com"
                                            autocomplete="email"
                                            required
                                            bind:value={form.email}
                                        />
                                    </div>

                                    <div class="form-group full-width">
                                        <label for="phone">
                                            Phone Number *
                                        </label>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="+961 XX XXX XXX"
                                            autocomplete="tel"
                                            required
                                            bind:value={form.phone}
                                        />
                                    </div>
                                </div>
                            </section>

                            <!-- DELIVERY INFORMATION -->
                            <section class="checkout-section">
                                <div class="section-heading">
                                    <span class="section-number">02</span>
                                    <div>
                                        <h2>Delivery Information</h2>
                                        <p>Where should we deliver your order?</p>
                                    </div>
                                </div>

                                <div class="form-grid">
                                    <div class="form-group full-width">
                                        <label for="country">Country *</label>
                                        <select
                                            id="country"
                                            name="country"
                                            required
                                            bind:value={form.country}
                                        >
                                            <option value="Lebanon">Lebanon</option>
                                            <option value="United Arab Emirates">
                                                United Arab Emirates
                                            </option>
                                            <option value="Saudi Arabia">
                                                Saudi Arabia
                                            </option>
                                            <option value="Qatar">Qatar</option>
                                            <option value="Kuwait">Kuwait</option>
                                            <option value="United States">
                                                United States
                                            </option>
                                            <option value="United Kingdom">
                                                United Kingdom
                                            </option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                    <div class="form-group full-width">
                                        <label for="address">Street Address *</label>
                                        <input
                                            id="address"
                                            name="address"
                                            type="text"
                                            placeholder="Street name, building number"
                                            autocomplete="street-address"
                                            required
                                            bind:value={form.address}
                                        />
                                    </div>

                                    <div class="form-group full-width">
                                        <label for="apartment">
                                            Apartment, Suite, Unit
                                            <span>(Optional)</span>
                                        </label>
                                        <input
                                            id="apartment"
                                            name="apartment"
                                            type="text"
                                            placeholder="Apartment, floor, etc."
                                            bind:value={form.apartment}
                                        />
                                    </div>

                                    <div class="form-group">
                                        <label for="city">City *</label>
                                        <input
                                            id="city"
                                            name="city"
                                            type="text"
                                            placeholder="City"
                                            autocomplete="address-level2"
                                            required
                                            bind:value={form.city}
                                        />
                                    </div>

                                    <div class="form-group">
                                        <label for="postalCode">
                                            Postal Code
                                            <span>(Optional)</span>
                                        </label>
                                        <input
                                            id="postalCode"
                                            name="postalCode"
                                            type="text"
                                            placeholder="Postal code"
                                            autocomplete="postal-code"
                                            bind:value={form.postalCode}
                                        />
                                    </div>

                                    <div class="form-group full-width">
                                        <label for="deliveryNotes">
                                            Delivery Instructions
                                            <span>(Optional)</span>
                                        </label>
                                        <textarea
                                            id="deliveryNotes"
                                            name="deliveryNotes"
                                            rows="3"
                                            placeholder="Additional information about your delivery..."
                                            bind:value={form.deliveryNotes}
                                        ></textarea>
                                    </div>
                                </div>
                            </section>

                            <!-- PAYMENT METHOD -->
                            <section class="checkout-section">
                                <div class="section-heading">
                                    <span class="section-number">03</span>
                                    <div>
                                        <h2>Payment Method</h2>
                                        <p>Choose how you would like to arrange payment.</p>
                                    </div>
                                </div>

                                <label class="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="manual_bank_transfer"
                                        bind:group={form.paymentMethod}
                                    />

                                    <span class="payment-icon">
                                        <svg viewBox="0 0 24 24" fill="none">
                                            <path
                                                d="M3 9h18M5 9v9m4-9v9m6-9v9m4-9v9M3 21h18M12 3 3 8h18l-9-5Z"
                                                stroke="currentColor"
                                                stroke-width="1.5"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                    </span>

                                    <span class="payment-description">
                                        <strong>Manual Bank Transfer</strong>
                                        <small>
                                            Our team will contact you to arrange
                                            the payment and provide transfer details.
                                        </small>
                                    </span>

                                    <span class="payment-check"></span>
                                </label>

                                <div class="payment-notice">
                                    <span>ⓘ</span>
                                    <p>
                                        No online payment is required at this stage.
                                        We will contact you after receiving your
                                        order to coordinate the transfer.
                                    </p>
                                </div>
                            </section>

                            <button
                                class="mobile-place-order"
                                type="submit"
                                disabled={submitting}
                            >
                                {submitting ? 'Processing...' : 'Place Order'}
                            </button>
                        </div>

                        <!-- ORDER SUMMARY -->
                        <aside class="order-summary">
                            <div class="summary-header">
                                <h2>Your Order</h2>
                                <span>{totalItems} items</span>
                            </div>

                            <div class="summary-products">
                                {#each cartItems as item (item.productId)}
                                    <div class="summary-product">
                                        <div class="summary-image">
                                            {#if item.imageUrl}
                                                <img
                                                    src={item.imageUrl}
                                                    alt={item.name}
                                                />
                                            {:else}
                                                <span>No image</span>
                                            {/if}

                                            <span class="quantity-badge">
                                                {item.quantity}
                                            </span>
                                        </div>

                                        <div class="summary-product-info">
                                            <h3>{item.name}</h3>
                                            <span>
                                                ${item.price.toFixed(2)} each
                                            </span>
                                        </div>

                                        <strong>
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </strong>
                                    </div>
                                {/each}
                            </div>

                            <div class="summary-calculations">
                                <div>
                                    <span>Subtotal</span>
                                    <strong>${subtotal.toFixed(2)}</strong>
                                </div>

                                <div>
                                    <span>Shipping</span>
                                    <span class="shipping-pending">
                                        To be confirmed
                                    </span>
                                </div>
                            </div>

                            <div class="summary-total">
                                <span>Subtotal before shipping</span>
                                <strong>${subtotal.toFixed(2)}</strong>
                            </div>

                            <p class="summary-note">
                                Shipping costs will be confirmed by our team
                                when arranging your order.
                            </p>

                            <button
    class="desktop-place-order"
    type="submit"
    disabled={submitting}
>
    {submitting ? 'Processing...' : 'Place Order'}
    {#if !submitting}
        <span>→</span>
    {/if}
</button>

                            <div class="secure-note">
                                <span>✓</span>
                                Your information is used to process your order.
                            </div>
                        </aside>
                    </div>
                </form>
            {/if}
        </div>
    </main>
{/if}

<style>
    :global(body) {
        margin: 0;
        background: #faf9f7;
    }

    .checkout-page,
    .confirmation-page {
        min-height: 100vh;
        padding: 55px 24px 80px;
        background: #faf9f7;
        color: #343a40;
        font-family: var(--font-sans, 'Inter', sans-serif);
    }

    .checkout-container {
        max-width: 1120px;
        margin: 0 auto;
    }

    .checkout-heading {
        text-align: center;
        margin-bottom: 45px;
        position: relative;
    }

    .back-link {
        position: absolute;
        left: 0;
        top: 5px;
        color: #71808a;
        font-size: 13px;
        text-decoration: none;
    }

    .back-link span {
        margin-right: 6px;
    }

    .eyebrow {
        display: block;
        margin-bottom: 12px;
        color: #29b24a;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 2px;
    }

    .checkout-heading h1,
    .confirmation-card h1 {
        margin: 0;
        font-size: clamp(30px, 4vw, 40px);
        font-weight: 650;
        letter-spacing: -1.2px;
    }

    .checkout-heading p {
        color: #87939b;
        font-size: 14px;
    }

    .checkout-layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 390px;
        align-items: start;
        gap: 35px;
    }

    .checkout-main {
        display: flex;
        flex-direction: column;
        gap: 22px;
    }

    .checkout-section,
    .order-summary {
        padding: 28px;
        background: #fff;
        border: 1px solid #edf0ed;
        border-radius: 9px;
    }

    .section-heading {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 27px;
    }

    .section-number {
        width: 37px;
        height: 37px;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        border-radius: 50%;
        background: #f0f8f1;
        color: #29b24a;
        font-size: 13px;
        font-weight: 700;
    }

    .section-heading h2 {
        margin: 0;
        color: #343a40;
        font-size: 17px;
        font-weight: 650;
    }

    .section-heading p {
        margin: 5px 0 0;
        color: #929da4;
        font-size: 12px;
    }

    .form-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 19px 15px;
    }

    .form-group {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
    }

    .full-width {
        grid-column: 1 / -1;
    }

    .form-group label {
        color: #49545b;
        font-size: 12px;
        font-weight: 600;
    }

    .form-group label span {
        color: #9ba5ab;
        font-weight: 400;
    }

    .form-group input,
    .form-group select,
    .form-group textarea {
        width: 100%;
        min-height: 45px;
        padding: 11px 13px;
        box-sizing: border-box;
        border: 1px solid #e4e8e5;
        border-radius: 5px;
        background: #fff;
        color: #343a40;
        font: inherit;
        font-size: 13px;
        outline: none;
        transition: border-color 0.2s;
    }

    .form-group textarea {
        resize: vertical;
    }

    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
        border-color: #29b24a;
    }

    .form-group input::placeholder,
    .form-group textarea::placeholder {
        color: #b0b8bc;
    }

    .payment-option {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 18px;
        border: 1px solid #29b24a;
        border-radius: 7px;
        background: #fbfefb;
        cursor: pointer;
    }

    .payment-option input {
        accent-color: #29b24a;
        width: 17px;
        height: 17px;
        flex-shrink: 0;
    }

    .payment-icon {
        width: 43px;
        height: 43px;
        display: grid;
        place-items: center;
        border-radius: 6px;
        background: #eff8f0;
        color: #29b24a;
    }

    .payment-icon svg {
        width: 23px;
        height: 23px;
    }

    .payment-description {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 5px;
    }

    .payment-description strong {
        font-size: 13px;
    }

    .payment-description small {
        color: #87939b;
        font-size: 11px;
        line-height: 1.6;
    }

    .payment-check {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #29b24a;
    }

    .payment-notice {
        display: flex;
        gap: 10px;
        margin-top: 16px;
        padding: 13px;
        border-radius: 5px;
        background: #f7f9f7;
        color: #7e8b82;
        font-size: 11px;
        line-height: 1.7;
    }

    .payment-notice p {
        margin: 0;
    }

    .order-summary {
        position: sticky;
        top: 25px;
    }

    .summary-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-bottom: 20px;
        border-bottom: 1px solid #edf0ed;
    }

    .summary-header h2 {
        margin: 0;
        font-size: 17px;
    }

    .summary-header > span {
        color: #87939b;
        font-size: 12px;
    }

    .summary-products {
        display: flex;
        flex-direction: column;
    }

    .summary-product {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 17px 0;
        border-bottom: 1px solid #f0f1ef;
    }

    .summary-image {
        position: relative;
        width: 57px;
        height: 65px;
        flex-shrink: 0;
        display: grid;
        place-items: center;
        background: #f7f5f3;
        border-radius: 5px;
    }

    .summary-image img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }

    .quantity-badge {
        position: absolute;
        top: -7px;
        right: -7px;
        width: 19px;
        height: 19px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        background: #29b24a;
        color: white;
        font-size: 10px;
    }

    .summary-product-info {
        flex: 1;
        min-width: 0;
    }

    .summary-product-info h3 {
        margin: 0 0 5px;
        font-size: 12px;
        font-weight: 600;
        line-height: 1.5;
    }

    .summary-product-info span {
        color: #929da4;
        font-size: 11px;
    }

    .submit-error {
    margin-bottom: 20px;
    padding: 13px 16px;
    border: 1px solid #f0caca;
    border-radius: 5px;
    background: #fff5f5;
    color: #b42318;
    font-size: 13px;
}

    .summary-product > strong {
        font-size: 12px;
        white-space: nowrap;
    }

    .summary-calculations {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 20px 0;
    }

    .summary-calculations > div,
    .summary-total {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 12px;
    }

    .summary-calculations span {
        color: #87939b;
    }

    .shipping-pending {
        font-size: 11px;
    }

    .summary-total {
        padding-top: 18px;
        border-top: 1px solid #edf0ed;
    }

    .summary-total strong {
        font-size: 21px;
    }

    .summary-note {
        margin: 12px 0 20px;
        color: #929da4;
        font-size: 10px;
        line-height: 1.7;
    }

    .desktop-place-order,
    .mobile-place-order,
    .primary-button {
        width: 100%;
        min-height: 49px;
        padding: 13px 20px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10px;
        border: none;
        border-radius: 5px;
        background: #29b24a;
        color: #fff;
        font-size: 13px;
        font-weight: 650;
        cursor: pointer;
        transition: background 0.2s;
    }

    .desktop-place-order:hover,
    .mobile-place-order:hover,
    .primary-button:hover {
        background: #23963e;
    }

    .secure-note {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 7px;
        margin-top: 17px;
        color: #929da4;
        font-size: 10px;
    }

    .secure-note span {
        color: #29b24a;
    }

    .mobile-place-order {
        display: none;
    }

    .empty-checkout {
        padding: 70px 20px;
        text-align: center;
        background: white;
        border-radius: 9px;
    }

    .empty-checkout p {
        color: #87939b;
        font-size: 13px;
    }

    .empty-checkout button {
        max-width: 220px;
        margin: 25px auto 0;
    }

    .confirmation-page {
        display: grid;
        place-items: center;
    }

    .confirmation-card {
        width: min(100%, 500px);
        padding: 45px 35px;
        text-align: center;
        background: #fff;
        border: 1px solid #edf0ed;
        border-radius: 10px;
    }

    .success-icon {
        width: 65px;
        height: 65px;
        display: grid;
        place-items: center;
        margin: 0 auto 25px;
        border-radius: 50%;
        background: #eff8f0;
        color: #29b24a;
    }

    .success-icon svg {
        width: 32px;
        height: 32px;
    }

    .confirmation-card > p {
        color: #87939b;
        font-size: 13px;
        line-height: 1.8;
    }

    .confirmation-info {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin: 25px 0;
        padding: 18px;
        border-radius: 6px;
        background: #f7f9f7;
        text-align: left;
        font-size: 12px;
        line-height: 1.7;
    }

    .confirmation-info span {
        color: #87939b;
    }

    @media (max-width: 850px) {
        .checkout-layout {
            grid-template-columns: 1fr;
        }

        .order-summary {
            position: static;
        }

        .desktop-place-order {
            display: none;
        }

        .mobile-place-order {
            display: flex;
        }

        .checkout-heading {
            margin-bottom: 35px;
        }
    }

    @media (max-width: 550px) {
        .checkout-page,
        .confirmation-page {
            padding: 30px 15px 45px;
        }

        .back-link {
            position: static;
            display: block;
            margin-bottom: 30px;
            text-align: left;
        }

        .checkout-section,
        .order-summary {
            padding: 21px 17px;
        }

        .form-grid {
            grid-template-columns: 1fr;
        }

        .full-width {
            grid-column: auto;
        }

        .confirmation-card {
            padding: 35px 22px;
        }
    }
</style>
