import Container from './Container'
import React from 'react'
import Logo from './Logo'
import Headermanu from './HeaderMenu'

function Header() {
  return (
    <header className='bg-white border-b border-gray-800/20'>
    <Container className="flex justify-between items-center py-5 ">
      <Logo />
      <Headermanu />
      <div>Other</div>
    </Container>
    </header>
  )
}

export default Header
