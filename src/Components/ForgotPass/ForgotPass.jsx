import React from 'react'
import { Link , useNavigate} from "react-router-dom"; 
import { useFormik } from "formik";
import * as YUP from "yup";
import { useState } from "react";
import axios from 'axios';



export default function ForgotPass() {
const [isLoading,setIsLoding] =useState(false);
  let navigate= useNavigate()
  let validation = YUP.object().shape({
    email: YUP.string().required("Email is required").email("Invalid email"),})
 
  function handleRegister(values) {
    console.log(values);
    setIsLoding(true);
    axios.post("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords", values)
      .then(({ data }) => {
        console.log(data);

        if(data.message =="success"){
          localStorage.setItem("setToken",data.token);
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
    },
    validationSchema: validation,
    onSubmit: handleRegister,
  });
  return (
    <section className="bg-[#F9FAFB] min-h-screen overflow-hidden rounded">
      <div className="max-w-xl mx-auto mt-4">
        <div className="text-center">
          <h1 className="text-main text-2xl font-bold mb-3">Cartify</h1>
          <h2 className="text-4xl font-bold mb-4">Forgot your password?</h2>
          <p>
            {" "}
            Enter you email address and we'll send you instructions to reset your password
          </p>
        </div>
        <form  onSubmit={formik.handleSubmit} className="mt-5 max-w-sm mx-auto bg-white p-4 rounded shadow-lg">
          <div className="mb-5">
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-900"
            >
              Email Address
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
          <button
            type="submit"
            className="text-white w-full bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center "
          >{isLoading?<span className="loader"></span>:"Send Reset Instructions"}<Link to={"/VerifyResetPass"}></Link></button>
          <div className="flex items-start mb-5 justify-center mt-3">
              <Link to={"/login"} className="text-main text-sm font-normal "> Back to sign in</Link>
          </div>
        </form>
      </div>
    </section>
  )
}
