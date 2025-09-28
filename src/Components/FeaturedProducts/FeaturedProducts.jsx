import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../Context/CartContext/CartContext";
import toast from "react-hot-toast";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading,setIsLoading] =useState(false);
  const [selectedProducts,setSelectedProducts] =useState(null);

  let {addUserCart}= useContext(CartContext);
  function addCartItem(productId){
    setSelectedProducts(productId);
    setIsLoading(true);
    addUserCart(productId).then(res=>{
      console.log(res);
      toast.success(res.data.message);
    }).catch(err=>{
      console.log(err);
      toast.error(err.data.message);
    }).finally(()=>{
        setIsLoading(false);
      })
  }

  function getAllProducts() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products`)
      .then(({ data }) => {
        console.log(data.data);
        setProducts(data.data);
      })
      .catch((err) => {
        console.log(err);
      })
  }
  useEffect(() => {
    getAllProducts();
  },[]);
  return (
    <section className="py-14 bg-[#F9FAFB]">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-3">Featured Products</h2>
        <p>Discover our handpicked selection of premium products.</p>
      </div>
      <div className="w-[85%] mx-auto myContainer grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
        {products.map((product) => 
          <div key={product._id} className="border shadow bg-white rounded-t-lg">
            <Link to={`/product-details/${product._id}/${product.category._id}`}>
             <div>
              <img
                src={product.imageCover}
                alt={product.title}
                className="w-full h-[350px] object-contain"
              />
            </div>
            </Link>
           
            <div className="px-5 pb-4">
              <span className="text-[#8A9099] text-sm mt-2">
                {product.category.name}
              </span>
              <h3 className="font-[500] mb-2 text-lg">{product.title}</h3>
              <p className="mb-3">{product.description.split(" ").slice(0,10).join(" ")}</p>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center">
                    <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
                    <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
                    <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
                    <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
                    <i className="fa-solid fa-star-half-stroke text-yellow-400 text-sm"></i>
                </div>
                {products.sold<20000? 
                <span className="text-gray-500 text-sm">({product.sold})</span>:null}
                
              </div>

              <div className="flex justify-between items-center mt-2">
                <p className="text-2xl font-bold">${product.price}</p>
                <p className="text-green-600 font-[500]">In Stock</p>
              </div>
              <button onClick={()=>addCartItem(product._id)} className="bg-main rounded-md w-full mt-3 text-white h-10">{isLoading && selectedProducts== product._id?<span className="loader"></span>:<span><i className="font-semibold fa-solid fa-cart-plus me-1"></i>Add To Cart</span>}</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
