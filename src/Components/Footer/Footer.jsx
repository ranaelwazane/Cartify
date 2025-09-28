import React from "react";
import { Link } from "react-router-dom"; 
export default function Footer() {
  return (
    <footer className="bg-[#111827] text-white py-9 ">
      <div className="w-[90%] mx-auto grid md:grid-cols-2 lg:grid-cols-[40%_25%_25%] gap-[5%]">
        <div>
          <h2 className="text-main text-xl font-bold mb-4">Cartify</h2>
          <p className="text-sm">
            Your one-stop destination for premium products. We offer quality
            items with exceptional customer service and fast delivery.
          </p>
        </div>
        <div >
          <h3 className="mb-5 font-medium">Quick Links</h3>
          <ul className='justify-center gap-4 text-gray-400'>
            <li>
              <Link to={"/products"}>Products</Link>
            </li>
            <li>
              <Link to={"/cart"}>Cart</Link>
            </li>
            <li>
              <Link to={"/wishlist"}>WishList</Link>
            </li>
            <li>
              <Link to={"/orders"}>My Orders</Link>
            </li>
          </ul>
        </div>
        <div >
          <h3 className="mb-5 font-medium">Contact Us</h3>
          <div>
            <div className="text-gray-400 flex">
              <i className="fa-regular fa-envelope mt-1 "></i>
              <p className="ms-2">support@cartify.com</p>
            </div>
            <div className="text-gray-400 flex">
              <i className="fa-solid fa-phone mt-1 "></i>
              <p className="ms-2">+1 (555) 123-4567</p>
            </div>
            <div className="text-gray-400 flex">
              <i className="fa-solid fa-location-dot mt-1"></i>
              <p className="ms-2">123 Commerce St, NY</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
