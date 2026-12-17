
import type { RequestHandler } from './$types';
import { randomUUID } from 'node:crypto';
import { db } from '#lib/db/index.ts';
import {
    orders,
    orderItems,
    products
} from '#lib/db/schema.ts';

import { inArray, desc } from 'drizzle-orm';

// =========================================
// REQUEST TYPES
// =========================================

type CreateOrderRequest = {
    customer: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    };
    delivery: {
        country: string;
        address: string;
        apartment?: string | null;
        city: string;
        postalCode?: string | null;
        notes?: string | null;
    };
    items: {
        productId: string;
        quantity: number;
    }[];
};

type OrderItemData = Omit<
    typeof orderItems.$inferInsert,
    'orderId'
>[];


// =========================================
// GET ALL ORDERS
// =========================================

export const GET: RequestHandler = async () => {
    try {
        const allOrders = await db
            .select()
            .from(orders)
            .orderBy(desc(orders.createdAt));

        if (allOrders.length === 0) {
            return Response.json({
                success: true,
                data: []
            });
        }

        // Retrieve all associated order items
        const orderIds = allOrders.map((order) => order.id);

        const allItems = await db
            .select()
            .from(orderItems)
            .where(inArray(orderItems.orderId, orderIds));

        // Attach items to their corresponding orders
        const result = allOrders.map((order) => ({
            ...order,
            items: allItems.filter(
                (item) => item.orderId === order.id
            )
        }));

        return Response.json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error('GET ORDERS ERROR:', error);

        return Response.json(
            {
                success: false,
                message: 'Failed to retrieve orders.'
            },
            { status: 500 }
        );
    }
};


// =========================================
// POST NEW ORDER
// =========================================


export const POST: RequestHandler = async ({ request }) => {
    try {
        // =========================================
        // 1. RECEIVE CHECKOUT DATA
        // =========================================

        const body = await request.json() as CreateOrderRequest;

        const { customer, delivery, items } = body;

        // =========================================
        // 2. VALIDATE CUSTOMER INFORMATION
        // =========================================

        if (
            !customer?.firstName ||
            !customer?.lastName ||
            !customer?.email ||
            !customer?.phone
        ) {
            return Response.json(
                {
                    success: false,
                    message: 'Customer information is incomplete.'
                },
                { status: 400 }
            );
        }

        // =========================================
        // 3. VALIDATE DELIVERY INFORMATION
        // =========================================

        if (
            !delivery?.country ||
            !delivery?.address ||
            !delivery?.city
        ) {
            return Response.json(
                {
                    success: false,
                    message: 'Delivery information is incomplete.'
                },
                { status: 400 }
            );
        }

        // =========================================
        // 4. VALIDATE ORDER ITEMS
        // =========================================

        if (!Array.isArray(items) || items.length === 0) {
            return Response.json(
                {
                    success: false,
                    message: 'Your order must contain at least one product.'
                },
                { status: 400 }
            );
        }

        const validItems = items.every(
            (item) =>
                item &&
                typeof item.productId === 'string' &&
                item.productId.length > 0 &&
                Number.isSafeInteger(item.quantity) &&
                item.quantity > 0
        );

        if (!validItems) {
            return Response.json(
                {
                    success: false,
                    message: 'Invalid order items.'
                },
                { status: 400 }
            );
        }

        // =========================================
        // 5. COMBINE DUPLICATE PRODUCTS
        // =========================================

        const quantities = new Map<string, number>();

        for (const item of items) {
            const newQuantity =
                (quantities.get(item.productId) ?? 0) + item.quantity;

            if (!Number.isSafeInteger(newQuantity)) {
                return Response.json(
                    {
                        success: false,
                        message: 'Invalid product quantity.'
                    },
                    { status: 400 }
                );
            }

            quantities.set(item.productId, newQuantity);
        }

        const productIds = [...quantities.keys()];

        // =========================================
        // 6. FETCH PRODUCTS FROM DATABASE
        // =========================================

        const dbProducts = await db
            .select()
            .from(products)
            .where(inArray(products.id, productIds));

        if (dbProducts.length !== productIds.length) {
            return Response.json(
                {
                    success: false,
                    message: 'One or more products could not be found.'
                },
                { status: 400 }
            );
        }

        // =========================================
        // 7. VALIDATE PRODUCTS AND CALCULATE TOTALS
        // =========================================

        const orderItemsData: OrderItemData = [];

        let subtotal = 0;

        for (const product of dbProducts) {

            // Check whether product is active
            if (!product.isActive) {
                return Response.json(
                    {
                        success: false,
                        message: `${product.name} is currently unavailable.`
                    },
                    { status: 400 }
                );
            }

            const quantity = quantities.get(product.id)!;

            // Check available stock
            if (product.quantity < quantity) {
                return Response.json(
                    {
                        success: false,
                        message: `Insufficient stock for ${product.name}.`
                    },
                    { status: 400 }
                );
            }

            // Always use the actual database price
            const unitPrice = Number(product.price);
            const lineTotal = unitPrice * quantity;

            subtotal += lineTotal;

            // Prepare order item snapshot
            orderItemsData.push({
                productId: product.id,
                productName: product.name,
                imageUrl: product.imageUrl,
                unitPrice: unitPrice.toFixed(2),
                quantity,
                lineTotal: lineTotal.toFixed(2)
            });
        }

        // =========================================
        // 8. PREPARE ORDER INFORMATION
        // =========================================

        const orderId = randomUUID();

        // Shipping is not calculated yet
        const shippingCost = null;
        const total = null;

        // =========================================
        // 9. INSERT ORDER AND ITEMS USING NEON BATCH
        // =========================================

        const [createdOrderRows] = await db.batch([

            // First query: Create the order
            db
                .insert(orders)
                .values({
                    id: orderId,

                    firstName: customer.firstName.trim(),
                    lastName: customer.lastName.trim(),
                    email: customer.email.trim(),
                    phone: customer.phone.trim(),

                    country: delivery.country.trim(),
                    address: delivery.address.trim(),
                    apartment: delivery.apartment?.trim() || null,
                    city: delivery.city.trim(),
                    postalCode: delivery.postalCode?.trim() || null,
                    deliveryNotes: delivery.notes?.trim() || null,

                    paymentMethod: 'manual_bank_transfer',
                    paymentStatus: 'pending',
                    status: 'pending_confirmation',

                    subtotal: subtotal.toFixed(2),
                    shippingCost,
                    total,
                    currency: 'USD'
                })
                .returning(),

            // Second query: Create all order items
            db
                .insert(orderItems)
                .values(
                    orderItemsData.map((item) => ({
                        ...item,
                        orderId
                    }))
                )

        ]);

        // =========================================
        // 10. CHECK CREATED ORDER
        // =========================================

        const createdOrder = createdOrderRows[0];

        if (!createdOrder) {
            throw new Error('Order could not be created.');
        }

        // =========================================
        // 11. RETURN SUCCESS RESPONSE
        // =========================================

        return Response.json(
            {
                success: true,
                message: 'Order created successfully.',
                data: {
                    ...createdOrder,
                    items: orderItemsData
                }
            },
            { status: 201 }
        );

    } catch (error) {

        console.error('CREATE ORDER ERROR:', error);

        return Response.json(
            {
                success: false,
                message: 'Failed to create order.'
            },
            { status: 500 }
        );
    }
};

