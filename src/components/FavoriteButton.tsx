import { Heart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const FavoriteButton = () => {
  return (
    <Link href={'/favorite'} className='relative group'>
      <Heart className='w-6 h-6 hover:text-light-green hoverEffect'/>
      <span className='absolute -top-1 -right-1 bg-dark-green h-4 w-4 rounded-full text-white text-xs font-semibold flex items-center justify-center'>0</span>
    </Link>
  )
}

export default FavoriteButton