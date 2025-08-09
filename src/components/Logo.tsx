import { cn } from '@/lib/utils';
import Link from 'next/link';
import React from 'react'

const Logo = ({className}:{className?:string;}) => {
  return (
    <Link href='{"/"}' className={cn("text-2xl font-black text-dark-green uppercase tracking-wider hover:text-light-green hoverEffect group", className)}>
      <h2>Fashi<span className='text-light-green hoverEffect group-hover:text-dark-green'>la.</span></h2>
    </Link>
  )
}

export default Logo
