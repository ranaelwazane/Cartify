import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TokenContext } from "../../Context/UserTokenContext/UserTokenContext";

export default function NavBar() {
  let { userToken ,setUserToken} = useContext(TokenContext);
  const navigate = useNavigate();

  function handleLogout(){
    localStorage.removeItem("userToken");
    setUserToken(null);
    navigate("/Login");
  }
  return (
    <nav className="shadow py-5">
      <div className="w-[90%] mx-auto flex justify-between">
        <div className="flex items-center gap-10">
          <Link className="text-main text-2xl font-bold" to={"/"}>
            Cartify
          </Link>
          {userToken ? (
            <ul className="flex justify-center gap-7">
              <li>
                <Link to={"/products"}>Products</Link>
              </li>
              <li>
                <Link to={"/cart"}>Cart</Link>
              </li>
              <li>
                <Link to={"/wishlist"}>WishList</Link>
              </li>
            </ul>
          ) : null}
        </div>
        <div className="flex items-center gap-10 max-md:hidden">
          {userToken ? (
            <>
              <Link to={"/wishlist"}>
                <i className="fa-regular fa-heart text-xl text-gray-700"></i>
              </Link>
              <Link to={"/cart"}>
                <i className="fa-solid fa-cart-shopping text-xl text-gray-700"></i>
              </Link>
            </>
          ) : null}
          {userToken ? (
            <button onClick={handleLogout} className="btn" >
              Logout
            </button>
          ) : (
            <Link className="btn" to={"/login"}>
              <button>Sign In</button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
