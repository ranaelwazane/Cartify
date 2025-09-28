import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CartContext } from "../../Context/CartContext/CartContext";
import toast from "react-hot-toast";

export default function ProductsDetails() {
  let { id, categoryID } = useParams();
  const [isLoading,setIsLoading] =useState(false);
  console.log(id);
  const [product, setProduct] = useState({});
  const [relatedProducts, setRelatedProducts] = useState([]);

  let {addUserCart}= useContext(CartContext);
function addCartItem(productId){ 
    setIsLoading(true);
    addUserCart(productId).then(res=>{
      console.log(res)
          toast.success(res.data.message);
    }).catch(err=>{
      console.log(err);
          toast.error(err.data.message);
    }).finally(()=>{
        setIsLoading(false);
      })
  }
  function getSpecificProduct() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
      .then(({ data }) => {
        setProduct(data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  function getRelatedProducts() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products`)
      .then(({ data }) => {
        let x = data.data.filter(
          (item) => {
                return item.category._id === categoryID && item._id !== id;
            }
        );
        setRelatedProducts(x) ;
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(() => {
    getSpecificProduct();
    getRelatedProducts();
  }, [id])

  return (
    <>
      <section className="py-10">
        <div className="myContainer flex gap-10 ">
          <div className="w-1/4">
            <img
              src={product?.imageCover}
              alt={product?.title}
              className="w-full"
            ></img>
          </div>
          <div className="flex-1">
            <span>{product?.category?.name}</span>
            <h1 className="text-4xl font-bold my-5">{product.title}</h1>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center">
                <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
                <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
                <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
                <i className="fa-solid fa-star text-yellow-400 text-sm"></i>
                <i className="fa-solid fa-star-half-stroke text-yellow-400 text-sm"></i>
              </div>
              {product.sold < 20000 ? (
                <span className="text-gray-500 text-sm">({product?.sold})</span>
              ) : null}
            </div>
            <div className="flex justify-between items-center my-y">
              <p className="text-2xl font-bold">${product.price}</p>
              <p className="text-green-600 font-[500]">In Stock</p>
            </div>
            <p className="mb-3">{product?.description}</p>
                          <button onClick={()=>addCartItem(product._id)} className="bg-main rounded-md w-full mt-3 text-white h-10">{isLoading ?<span className="loader"></span>:<span><i className="font-semibold fa-solid fa-cart-plus me-1"></i>Add To Cart</span>}</button>
          </div>
        </div>
      </section>
      <section className="myContainer">
        <h2 className="text-2xl mb-8 font-bold">Related Products</h2>
        <div className="w-[90%] mx-auto grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {relatedProducts.map((product) => (
            <div
              key={product._id}
              className="border shadow bg-white rounded-t-lg"
            >
              <Link
                to={`/product-details/${product._id}/${product.category._id}`}
              >
                <div>
                  <img
                    src={product.imageCover}
                    alt={product.title}
                    className="w-full h-[350px] object-contain"
                  />
                </div>
              </Link>

              <div className="px-5 pb-4">
                <h3 className="font-[500] mb-2 text-lg">{product.title}</h3>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-2xl font-bold">${product.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
