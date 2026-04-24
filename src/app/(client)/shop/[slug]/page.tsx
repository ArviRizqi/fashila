import React from 'react';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import Image from 'next/image';
import Container from '@/components/Container';
import { Product } from '../../../../sanity.types';
import { PortableText } from '@portabletext/react';

export const revalidate = 60; // revalidate this page every 60 seconds

export async function generateStaticParams() {
  const query = `*[_type == "product"]{ "slug": slug.current }`;
  const slugs = await client.fetch(query);
  return slugs.map((item: any) => ({
    slug: item.slug,
  }));
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  const query = `*[_type == "product" && slug.current == $slug][0] {
    ...,
    "categories": categories[]->title
  }`;
  
  const product: Product = await client.fetch(query, { slug });

  if (!product) {
    return (
      <Container>
        <div className="py-20 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Product Not Found</h1>
        </div>
      </Container>
    );
  }

  const price = product.discount ? product.price - product.discount : product.price;

  return (
    <Container>
      <div className="py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Images */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
            {product.images && product.images.length > 0 ? (
              <Image
                src={urlFor(product.images[0]).url()}
                alt={product.name || "Product image"}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No Image Available
              </div>
            )}
          </div>
          {/* Thumbnails could go here */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {product.images.slice(1).map((image, index) => (
                <div key={index} className="relative w-24 h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={urlFor(image).url()}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
          
          <div className="mt-4 flex items-center gap-4">
            <span className="text-2xl font-bold text-gray-900">${price}</span>
            {product.discount && (
              <span className="text-lg text-gray-500 line-through">${product.price}</span>
            )}
            {product.status && (
              <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded uppercase">
                {product.status}
              </span>
            )}
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-medium text-gray-900">Description</h3>
            <div className="mt-2 text-gray-600 prose prose-sm">
              {product.description ? (
                <p>{product.description}</p>
              ) : (
                <p>No description provided.</p>
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-gray-200 pt-6">
            <button className="w-full bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors">
              Add to Cart
            </button>
          </div>
          
          <div className="mt-4 text-sm text-gray-500">
            {product.stock && product.stock > 0 ? (
              <span className="text-green-600 font-medium">{product.stock} in stock</span>
            ) : (
              <span className="text-red-600 font-medium">Out of stock</span>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
