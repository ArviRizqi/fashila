import React from 'react'
import HomeBanner from '@/components/HomeBanner'
import Container from '@/components/Container'
import ProductGrid from '@/components/ProductGrid'
const Home = () => {
  return (
    <Container>
      <HomeBanner/>
      <div className="py-10">
        <ProductGrid />
      </div>
    </Container>
  )
}

export default Home
