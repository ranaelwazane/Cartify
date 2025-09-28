import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import { useContext } from "react";
import { Link ,useNavigate} from "react-router-dom";
import * as YUP from "yup";
import { TokenContext } from "../../Context/UserTokenContext/UserTokenContext";
export default function Login() {

  const [isLoading,setIsLoding] =useState(false);
  const navigate= useNavigate();
  let {userToken,setUserToken} =useContext(TokenContext);
  let validation = YUP.object().shape({
    email: YUP.string().required("Email is required").email("Invalid email"),
    password: YUP.string().required("Password is required"),
  });
  function handleLogin(values) {
    console.log(values);
    setIsLoding(true);
    axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signin", values)
      .then(({ data }) => {
        console.log(data);
        if (data.message == "success") {
          localStorage.setItem("userToken", data.token);
          setUserToken(data.token);
          navigate("/");
        }
      })
      .catch((err) => {
       console.log(err.response.data.message);
       alert(err.response.data.message);
      }).finally(()=>{
        setIsLoding(false);
      })
  }
  let formik = useFormik({
    initialValues: {
      email: "",
      password: "",

    },
    validationSchema: validation,
    onSubmit: handleLogin,
  });
  return (
    <section className="bg-[#F9FAFB] min-h-screen overflow-hidden">
      <div className="max-w-xl mx-auto mt-4">
        <div className="text-center">
          <h1 className="text-main text-2xl font-bold mb-3">Cartify</h1>
          <h2 className="text-4xl font-bold mb-4">Sign in to your account</h2>
          <p>
            {" "}
            Or
            <Link to={"/register"} className="text-main mb-2 ms-2">
              Create a new account
            </Link>
          </p>
        </div>
        <form
          onSubmit={formik.handleSubmit}
          className="mt-5 max-w-sm mx-auto bg-white p-4 rounded shadow-lg"
        >
          <div className="mb-5">
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Your email
            </label>
            <input
              type="email"
              id="email"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
              placeholder="Enter your email"
              required=""
              name="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.name && formik.errors.name ? (
              <div
                className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 mt-2"
                role="alert"
              >
                {formik.errors.name}
              </div>
            ) : null}
          </div>
          <div className="mb-5">
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Your password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Create a password"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              required=""
              name="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.name && formik.errors.name ? (
              <div
                className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 mt-2"
                role="alert"
              >
                {formik.errors.name}
              </div>
            ) : null}
          </div>
          <div className="flex items-start mb-5 justify-between">
            <div className="flex items-center">
              <input
                id="terms"
                type="checkbox"
                defaultValue=""
                className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-main "
                required=""
              />

              <label
                htmlFor="terms"
                className="ms-2 text-sm font-medium text-gray-900 cursor-pointer"
              >
                Remember me
              </label>
            </div>
            <Link
              to={"/forgot-password"}
              className="text-main text-sm font-bold text-end"
            >
              Forgot Password
            </Link>
          </div>
          <button
            type="submit"
            className="text-white w-full bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center "
          >{isLoading?<span className="loader"></span>:"Sign in"}
          </button>
        </form>
      </div>
    </section>
  );
}
