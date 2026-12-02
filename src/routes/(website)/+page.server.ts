import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/db/index.ts';
import { products } from '#lib/db/schema.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const featured = await db
		.select()
		.from(products)
		.where(eq(products.isActive, true))
		.orderBy(desc(products.createdAt))
		.limit(8);

	return { featured };
};