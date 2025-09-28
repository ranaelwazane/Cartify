import React from 'react'
import { Link } from "react-router-dom";

export default function EmptyCart() {
  return (
    <section className='min-h-1vh text-center flex items-center justify-center'> 
    <div>
        <i className='fa-solid fa-bag-shopping text-5xl mb-5 mt-10'></i>
        <h1 className='text-4xl font-bold mb-5'>Your Cart is Empty</h1>
        <p className='mb-8'>Looks like you haven't added any items to your cart yet. Start shopping to fill it up!</p>
       <button>
        <Link to={"/Home"} className="bg-[#2563EB] py-3 scroll px-10 text-white text-lg rounded-md font-semibold">Start Shopping</Link>
       </button>
        
    </div>

    </section>
  )
}
