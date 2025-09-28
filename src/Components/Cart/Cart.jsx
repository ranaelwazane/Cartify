import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../../Context/CartContext/CartContext";
import EmptyCart from "../EmptyCart/EmptyCart";
import { Link } from "react-router-dom";

export default function Cart() {
  let { getUserCart, removeUserCart, updateUserCart, clearUserCart } =
    useContext(CartContext);
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);
  const [numOfCart, setNumOfCart] = useState(0);

  function getCart() {
    setLoading(true);
    getUserCart()
      .then(({ data }) => {
        console.log(data);
        setProducts(data.data.products);
        setTotalPrice(data.data.TotalCartPrice);
        setNumOfCart(data.numOfCartItems);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }
  function removeSpecificCart(productId) {
    removeUserCart(productId)
      .then(({ data }) => {
        console.log(data);
        setProducts(data.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  function clearCart() {
    clearUserCart()
      .then(({ data }) => {
        console.log(data);
        setProducts([]);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  function updateCartItem(productId, count) {
    updateUserCart(productId, count)
      .then(({ data }) => {
        console.log(data);
        setProducts(data.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(() => {
    getCart();
  });
  return (
    <>
      <section className="min-h-screen">
        {products.length != 0 ? (
          <div className="myContainer py-10">
            <div className="flex justify-between items-center mb-7">
              <h1 className="text-2xl font-bold">Shopping Cart</h1>
              <button onClick={clearCart} className="text-red-600">
                {" "}
                Clear Cart
              </button>
            </div>
            <div className="flex gap-5 items-start max-xl:flex-col">
              <div className="flex flex-col gap-8 w-3/4 max-xl:w-full">
                {products.map((product) => (
                  <div
                    key={product.product._id}
                    className="shadow p-8 rounded-lg border flex items-center justify-between"
                  >
                    <div className="flex items-center gap-5">
                      <img
                        src={product.product.imageCover}
                        className="w-[100px]"
                        alt={product.product.title}
                      />
                      <div>
                        <h2 className="text-xl font-bold">
                          {product.product.title}
                        </h2>
                        <p className="text-sm">
                          {product.product.category.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <button
                        onClick={() =>
                          updateCartItem(product.product._id, product.count - 1)
                        }
                        className="inline-flex items-center justify-center p-1 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200"
                        type="button"
                      >
                        <span className="sr-only">Quantity button</span>
                        <svg
                          className="w-3 h-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 18 2"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M1 1h16"
                          />
                        </svg>
                      </button>
                      <div className="ms-3">
                        <p>{product.count}</p>
                      </div>
                      <button
                        onClick={() =>
                          updateCartItem(product.product._id, product.count + 1)
                        }
                        className="inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200"
                        type="button"
                      >
                        <span className="sr-only">Quantity button</span>
                        <svg
                          className="w-3 h-3"
                          aria-hidden="true"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 18 18"
                        >
                          <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 1v16M1 9h16"
                          />
                        </svg>
                      </button>
                    </div>
                    <div>
                      <p className="font-bold text-lg">
                        ${product.count * product.price}
                      </p>
                      <p className="text-gray-400">{product.price}</p>
                    </div>
                    <button
                      onClick={() => {
                        removeSpecificCart(product.product._id);
                      }}
                    >
                      <i className="fa-solid fa-trash text-red-500 cursor-pointer"></i>
                    </button>
                  </div>
                ))}
              </div>

              <div className="border shadow w-1/4 rounded p-5">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                <div>
                  <div className="flex justify-between mb-3">
                    <h3> Subtotal ({numOfCart} items)</h3>
                    <p>${totalPrice}</p>
                  </div>
                  <div className="flex justify-between">
                    <h3>Shipping</h3>
                    <p>Free</p>
                  </div>
                  <div className="flex justify-between">
                    <h3>Tax</h3>
                    <p>$100</p>
                  </div>
                  <div className="flex justify-between">
                    <h3>Total</h3>
                    <p>${totalPrice + 100}</p>
                  </div>
                  <div className="">
                    <div className="mt-5 font-semibold">
                      <Link
                        className="w-full bg-main text-white block text-center py-2 rounded-md mb-3 max-xl:w-full"
                        to={"/checkout"}
                      >
                        {" "}
                        Procceed to checkout
                      </Link>
                      <Link
                        className="w-full bg-white text-black block text-center py-2 rounded-md mb-3 shadow-sm max-xl:w-full"
                        to={"/Home"}
                      >
                        {" "}
                        Continue Shopping
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <EmptyCart></EmptyCart>
        )}
      </section>
    </>
  );
}
