import React from 'react'
import { Product } from '../../sanity.types'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import Link from 'next/link'

const ProductCard = ({product}: {product: Product}) => {
  return (
    <div className="group border border-gray-200 rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow">
      <Link href={`/shop/${product?.slug?.current}`}>
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          {product?.images && product.images.length > 0 ? (
            <Image 
              src={urlFor(product.images[0]).url()} 
              alt={product.name || "Product Image"} 
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
          )}
          {product?.status && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded capitalize">
              {product.status}
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-4">
        <Link href={`/shop/${product?.slug?.current}`}>
          <h3 className="text-sm font-medium text-gray-900 truncate">{product?.name}</h3>
        </Link>
        <p className="mt-1 text-xs text-gray-500 line-clamp-1">{product?.description}</p>
        
        <div className="mt-3 flex items-center justify-between">
          <div className="flex flex-col">
            {product?.discount ? (
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-gray-900">${product.price - product.discount}</span>
                <span className="text-sm text-gray-400 line-through">${product.price}</span>
              </div>
            ) : (
              <span className="text-lg font-bold text-gray-900">${product?.price}</span>
            )}
          </div>
          <button className="bg-black text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
