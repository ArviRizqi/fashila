import { SignInButton } from '@clerk/nextjs'
import React from 'react'

const SignIn = () => {
  return (
    <SignInButton mode='modal'>
      <button className='text-sm font-semibold text-dark-green hover:text-dark-green/80 hover:"cursor-pointer hoverEffect'>
        Login
      </button>
    </SignInButton>
  )
}

export default SignIn
