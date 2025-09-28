import React from 'react'
import FeaturedProducts from '../FeaturedProducts/FeaturedProducts'

export default function Home() {
  return (
    <section>
      <header className='min-h-screen bg-gradient-to-r from-[#2159E2] to-[#6027AE] flex items-center'>
        <div className='w-[75%] mx-auto'>
          <div>
            <h1 className='text-4xl text-white font-bold'>Discover Amazing<br/> <span className='text-yellow-400'>Products</span></h1>
            <p className='text-gray-300'>Shop the latest trends with unbeatable prices and exceptional quality. Your perfect shopping experience starts here.</p>
            <div className='flex items-center gap-6 mt-4'>
              <button className='bg-[#2563EB] px-6 py-3 rounded-md text-white'>Shop Now</button>
              <button className='bg-white px-6 py-3 rounded-md text-black font-medium'>View Electronics</button>
            </div>
          </div>
        </div>
      </header>
      <section className='py-10 myContainer text-center'>
        <div>
          <h2 className='text-3xl font-bold mb-3'>Why Choose Cartify?</h2>
          <p>We're committed to providing you with the best shopping experience possible</p>
        </div>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-8'>
          <div className='flex flex-col items-center '>
            <div className='size-14 rounded-full bg-[#DBEAFE] flex items-cnter justify-center mb-3'>
              <i className='fa-solid fa-car-side text-main pt-5'></i>
            </div>
            <h3 className='mb-2 text-xl font-semibold'>Free Shipping</h3>
            <p className='text-gray-500 text-sm'>Free Shipping on orders over $50</p>
          </div>
          <div className='flex flex-col items-center '>
            <div className='size-14 rounded-full bg-[#DBEAFE] flex items-cnter justify-center mb-3'>
              <i className='fa-solid fa-shield text-main pt-5'></i>
            </div>
            <h3 className='mb-2 text-xl font-semibold'>Secure Payment</h3>
            <p className='text-gray-500 text-sm'>100% secure payment processing</p>
          </div>
          <div className='flex flex-col items-center '>
            <div className='size-14 rounded-full bg-[#DBEAFE] flex items-cnter justify-center mb-3'>
              <i className='fa-solid fa-headphones text-main pt-5'></i>
            </div>
            <h3 className='mb-2 text-xl font-semibold'>24/7 Support</h3>
            <p className='text-gray-500 text-sm'>Round-the-clock customer suport</p>
          </div>

        </div>
        
      </section>
      <FeaturedProducts></FeaturedProducts>

    </section>
  )
}
