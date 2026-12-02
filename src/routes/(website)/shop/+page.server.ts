import { and, desc, eq } from 'drizzle-orm';
import { db } from '#lib/db/index.ts';
import { categories, subcategories, products } from '#lib/db/schema.ts';
import { isUuid } from '#lib/validate.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const categoryParam = url.searchParams.get('categoryId');
	const subcategoryParam = url.searchParams.get('subcategoryId');

	const categoryId = categoryParam && isUuid(categoryParam) ? categoryParam : null;
	const subcategoryId = subcategoryParam && isUuid(subcategoryParam) ? subcategoryParam : null;

	// 1. selected category (must be active)
	const [category] = categoryId
		? await db
				.select()
				.from(categories)
				.where(and(eq(categories.id, categoryId), eq(categories.isActive, true)))
		: [];

	// a category was requested but is missing or inactive
	if (categoryId && !category) {
		return { products: [], category: null, subcategory: null, subcategories: [] };
	}

	// 2. subcategories of that category (used for the filter chips)
	const subcategoryList = category
		? await db
				.select()
				.from(subcategories)
				.where(and(eq(subcategories.categoryId, category.id), eq(subcategories.isActive, true)))
		: [];

	// only accept a subcategory that really belongs to the category
	const subcategory = subcategoryList.find((sub) => sub.id === subcategoryId) ?? null;

	// 3. products
	const filters = [eq(products.isActive, true)];
	if (category) filters.push(eq(products.categoryId, category.id));
	if (subcategory) filters.push(eq(products.subcategoryId, subcategory.id));

	const items = await db
		.select()
		.from(products)
		.where(and(...filters))
		.orderBy(desc(products.createdAt));

	return {
		products: items,
		category: category ?? null,
		subcategory,
		subcategories: subcategoryList
	};
};