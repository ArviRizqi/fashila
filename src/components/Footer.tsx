import React from 'react'
import FooterTop from './FooterTop'
import Container from './Container'
import Logo from './Logo'
import SocialMedia from './SocialMedia'
import { Subtext, Subtitle } from './ui/text'
import { categoriesData, quickLinksData } from '@/constants/data'
import Link from 'next/link'
import { Button } from './ui/button'

const Footer = () => {
  return (
    <footer className='border-t border-gray-800/20'>
        <Container>
          <FooterTop />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
            <div className="space-y-5 px-5">
              <Logo />
              <Subtext className='text-dark-blue-color'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rerum quos illum maiores dolor veniam error aliquid facere quasi debitis quae.</Subtext>
              <SocialMedia className='' iconClassName='border-dark-blue-color bg-dark-green/90 text-white/90 hover:border-dark-green hover:bg-dark-blue-color hover:text-white hoverEffect' tooltipClassName='bg-dark-blue-color text-white'/>
            </div>
            <div className="space-y-2 px-5">
              <Subtitle> Quick Links</Subtitle>
              <ul className='space-y-2'>
                {quickLinksData?.map((item) => (
                <li key={item?.title} className=' list-none'>
                  <Link href={item?.href}>
                    <Subtext className=' hover:text-dark-blue-color hoverEffect'>
                      {item?.title}
                    </Subtext>
                  </Link>
                </li>
              ))}
              </ul>
            </div>
            <div className="space-y-2 px-5">
              <Subtitle>Categories</Subtitle>
              <ul className='space-y-2'>
                {categoriesData?.map((item) => (
                <li key={item?.title} className=' list-none'>
                  <Link href={item?.href}>
                    <Subtext className=' hover:text-dark-blue-color hoverEffect'>
                      {item?.title}
                    </Subtext>
                  </Link>
                </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <Subtitle>Newsletter</Subtitle>
              <Subtext className=''>Subscribe for get the latest updates and offers.</Subtext>
              <form className='space-y-2'>
                <input placeholder="Enter your email" type="email" required className='w-full h-8 p-2'/>
                <Button className='w-full bg-dark-blue-color hover:bg-dark-blue-color/80'>Submit</Button>
              </form>
            </div>
          </div>
          <div className="py-6 border-t text-center text-sm text-gray-600">
            <p>
              © {new Date().getFullYear()} {""}
              <span className='text-dark-green font-black tracking-wider uppercase hover:text-light-green hoverEffet group'>
                Fashi
                <span className='text-light-green group-hover:text-dark-green hoverEffect'>la.</span>
              </span>
              .All rights reserved.
            </p>
          </div>
        </Container>
    </footer>
    
  )
}

export default Footer
