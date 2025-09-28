import axios from "axios";
import { useFormik } from "formik";
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as YUP from "yup";
import { TokenContext } from "../../Context/UserTokenContext/UserTokenContext";

export default function Register() {
  const [isLoading,setIsLoding] =useState(false);
  const navigate= useNavigate();
  let {userToken,setUserToken} = useContext(TokenContext) ;


  let validation = YUP.object().shape({
    name: YUP.string()
      .required("Name is required")
      .min(4, "Name must be at least 4 characters")
      .max(20, "Name must be less than 20 characters"),
    email: YUP.string().required("Email is required").email("Invalid email"),
    password: YUP.string()
      .required("Password is required")
      .matches(
        /^(?=.*\d)[A-Z][a-zA-Z0-9]{6,}$/,
        "Password must start with a capital letter, include at least one number, and be at least 7 characters"
      ),
    rePassword: YUP.string()
      .required("confirm password is required")
      .oneOf([YUP.ref("password")], "rePassword doesn't match password"),
    phone: YUP.string()
      .required("Phone number is requied")
      .matches(/^01[0125][0-9]{8}$/, "number is not correct"),
  });
  function handleRegister(values) {
    console.log(values);
    setIsLoding(true);
    axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signup", values)
      .then(({ data }) => {
        console.log(data);

        if(data.message =="success"){
          localStorage.setItem("userToken",data.token);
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
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema: validation,
    onSubmit: handleRegister,
  });
  return (
    <section className="bg-[#F9FAFB] min-h-screen overflow-hidden">
      <div className="max-w-xl mx-auto mt-4">
        <div className="text-center">
          <h1 className="text-main text-2xl font-bold mb-3">Cartify</h1>
          <h2 className="text-4xl font-bold mb-4">Create Your Account</h2>
          <p>
            {" "}
            Or
            <Link to={"/login"} className="text-main mb-2 ms-2 font-semibold">
              sign in a to your existing account
            </Link>
          </p>
        </div>
        <form
          onSubmit={formik.handleSubmit}
          className="mt-5 max-w-sm mx-auto bg-white p-4 rounded shadow-lg"
        >
          <div className="mb-5">
            <label
              htmlFor="name"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
              placeholder="Enter your name"
              required=""
              name="name"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.name && formik.errors.name ? (
              <div
                class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 mt-2"
                role="alert"
              >
                {formik.errors.name}
              </div>
            ) : null}
          </div>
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
            {formik.touched.email && formik.errors.email ? (
              <div
                class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 mt-2"
                role="alert"
              >
                {formik.errors.email}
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
            {formik.touched.password && formik.errors.password ? (
              <div
                className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 mt-2"
                role="alert"
              >
                {formik.errors.password}
              </div>
            ) : null}
          </div>
          <div className="mb-5">
            <label
              htmlFor="repeat-password"
              className="block mb-2 text-sm font-medium text-gray-900 "
            >
              RePassword
            </label>
            <input
              type="password"
              id="repeat-password"
              placeholder="Rewrite your password"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
              required=""
              name="rePassword"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.rePassword && formik.errors.rePassword ? (
              <div
                className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 mt-2"
                role="alert"
              >
                {formik.errors.rePassword}
              </div>
            ) : null}
          </div>
          <div className="mb-5">
            <label
              htmlFor="number"
              className="block mb-2 text-sm font-medium text-gray-900 "
            >
              Phone Number
            </label>
            <input
              type="text"
              id="number"
              placeholder="Enter your phone number"
              className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
              required=""
              name="phone"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.phone && formik.errors.phone ? (
              <div
                class="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 mt-2"
                role="alert"
              >
                {formik.errors.phone}
              </div>
            ) : null}
          </div>
          <div className="flex items-start mb-5">
            <div className="flex items-center h-5">
              <input
                id="terms"
                type="checkbox"
                defaultValue=""
                className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-main "
                required=""
              />
            </div>
            <label
              htmlFor="terms"
              className="ms-2 text-sm font-medium text-gray-900"
            >
              I agree with the{" "}
              <a href="#" className="text-blue-600 hover:underline ">
                terms and conditions
              </a>
            </label>
          </div>
          <button
            type="submit"
            className="text-white w-full bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center "
          >{isLoading?<Spinner></Spinner>:"Create Account"}
           
          </button>
        </form>
      </div>
    </section>
  );
}
