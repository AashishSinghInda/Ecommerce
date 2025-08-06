import React, { useContext, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import {counterContext} from '../pages/MainContext.jsx'

export default function Header() {

  // yaha per createcontext me state ko globaly use ka rahe hai 

  let {count,setcount} =useContext(counterContext)
  let {cart}  = useContext(counterContext)
  console.log(count)

  // useLocation ak react-router ka hooks hai jo hame object return karke deta hai object me se mamne pathname key ko destructure kiya hai jo hame current page ka path return karke deta hai 
  let {pathname} = useLocation()
  console.log(pathname)
 
  useEffect(()=>{
     window.scrollTo({
      top: "0",
     })                                             
  },[pathname])


  return (
    <div>
      <header className="shadow-lg px-3 py-5 dark:bg-gray-900">
  <nav className="flex justify-between max-w-[1320px] mx-auto">
    <div className="w-[130px] md:w-[200px] flex items-center">
      <img src="https://flowbite.com/docs/images/logo.svg" alt="LOGO" srcSet=""/>
      <h1 className='text-3xl font-bold pl-[15px] text-white'>KadriBazar</h1>
    </div>
    <div className="flex items-center gap-3">
      <div className="navLinks duration-500 absolute md:static md:w-auto w-full md:h-auto h-[85vh] bg-white flex md:items-center gap-[1.5vw] top-[100%] left-[-100%] px-5 md:py-0 py-5 dark:bg-gray-900 text-white text-1xl">
        <ul className="flex md:flex-row flex-col md:items-center md:gap-[2vw] gap-8  ">
          <li className="relative max-w-fit pr-3 md:pr-0 py-1 after:bg-gradient-to-r from-[#2b68e0] to-[#e710ea]  after:absolute after:h-1 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300">
            <Link to={'/'}>Home({count})</Link></li>
          <li className="relative max-w-fit pr-3 md:pr-0 py-1 after:bg-gradient-to-r from-[#2b68e0] to-[#e710ea]  after:absolute after:h-1 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300">
            <Link to={'/product'}>Product</Link></li>
          <li className="relative max-w-fit pr-3 md:pr-0 py-1 after:bg-gradient-to-r from-[#2b68e0] to-[#e710ea]  after:absolute after:h-1 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300">
            <Link to={'/cart'}>Cart({cart.length})</Link></li>
          <li className="relative max-w-fit pr-3 md:pr-0 py-1 after:bg-gradient-to-r from-[#2b68e0] to-[#710ea]  after:absolute after:h-1 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300">
            <Link to={'/register'}>Register</Link></li>
        </ul>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className="hover:bg-clip-text hover:text-transparent bg-gradient-to-br from-[#2b68e0] to-[#e710ea] border-solid border-2 border-[#5356e3]  font-bold text-white px-5 py-2 rounded-full ">
        <Link to={'/login'}>Login</Link></button>
        <ion-icon name="menu" onclick="onMenuToggle(this)" className="text-[30px] cursor-pointer md:hidden"></ion-icon>
      </div>
    </div>
  </nav>
    </header>
    </div>
  )
}
