import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';
import { products } from '../../../lib/db/schema';

const mockProducts = [
  {
    id: 1,
    name: 'Air Jordan 1 Retro High OG',
    brand: 'Nike',
    price: '170.00',
    description: 'The Air Jordan 1 Retro High OG brings back the classic silhouette with premium materials and iconic colorways.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/air-jordan-1-retro-high-og-shoes-Pph9LM.png',
    category: 'Basketball',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    name: 'Nike Air Max 90',
    brand: 'Nike',
    price: '120.00',
    description: 'The Nike Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU details.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/zwxes8uud05rkuei1mpt/air-max-90-shoes-6n3vKB.png',
    category: 'Lifestyle',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 3,
    name: 'Nike Dunk Low',
    brand: 'Nike',
    price: '100.00',
    description: 'Created for the hardwood but taken to the streets, the Nike Dunk Low returns with crisp overlays and original team colors.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b1bcbca4-e853-4df7-b329-5be3c61ee057/dunk-low-shoes-5FQWGR.png',
    category: 'Lifestyle',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 4,
    name: 'Nike Air Force 1 \'07',
    brand: 'Nike',
    price: '90.00',
    description: 'The radiance lives on in the Nike Air Force 1 \'07, the basketball original that puts a fresh spin on what you know best.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/air-force-1-07-shoes-WrLlWX.png',
    category: 'Lifestyle',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 5,
    name: 'Nike React Infinity Run Flyknit 3',
    brand: 'Nike',
    price: '160.00',
    description: 'A comfortable ride that\'s designed to help keep you running. Nike React technology delivers a soft, responsive ride.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/8439f823-86cf-4086-81d2-4f9ff9a66866/react-infinity-run-flyknit-3-road-running-shoes-XJFBlC.png',
    category: 'Running',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 6,
    name: 'Nike Blazer Mid \'77 Vintage',
    brand: 'Nike',
    price: '100.00',
    description: 'In the \'70s, Nike was the new shoe on the block. So new in fact, we were still breaking into the basketball scene.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/0a0fcbdb-0de3-4c35-8283-9b48c18d3785/blazer-mid-77-vintage-shoes-nw30B2.png',
    category: 'Lifestyle',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export async function GET() {
  try {
    if (db) {
      const allProducts = await db.select().from(products);
      return NextResponse.json(allProducts);
    } else {
      console.log('Using mock data for products');
      return NextResponse.json(mockProducts);
    }
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(mockProducts);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newProduct = await db.insert(products).values(body).returning();
    return NextResponse.json(newProduct[0]);
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
