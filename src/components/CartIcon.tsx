import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const CartIcon = () => {
  return (
    <Link href={'/art'} className='relative group'>
      <ShoppingBag className='w-6 h-6 hover:text-light-green hoverEffect'/>
      <span className='absolute -top-1 -right-1 bg-dark-green h-4 w-4 rounded-full font-semibold text-white text-xs flex items-center justify-center'>0</span>
    </Link>
  )
}

export default CartIcon
