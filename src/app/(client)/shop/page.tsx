import Container from '@/components/Container'
import React from 'react'
import { client } from '@/sanity/lib/client';
import ProductCard from '@/components/ProductCard';
import { Product } from '../../sanity.types';

export const revalidate = 60; // revalidate this page every 60 seconds

const ShopPage = async () => {
  const query = `*[_type == "product"] | order(_createdAt desc) {
    ...,
    "categories": categories[]->title
  }`;
  
  const products: Product[] = await client.fetch(query);

  return (
    <Container>
      <div className="py-10">
        <h1 className="text-3xl font-bold mb-6 text-gray-900">Shop All Products</h1>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products?.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <div className="col-span-full py-10 text-center text-gray-500">
              No products found.
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}

export default ShopPage
