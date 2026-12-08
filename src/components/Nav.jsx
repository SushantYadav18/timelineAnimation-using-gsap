import React from 'react'
import { IoMenu } from "react-icons/io5";
import { RxCross1 } from "react-icons/rx";
import useNavAnimation from '../Animation/useNavAnimation';
import Main from './Main';

const Nav = () => {
   const { openMenu, closeMenu } = useNavAnimation();

  return (
    <>
    <div className="relative w-full h-screen overflow-x-hidden">
        <img
          src="https://images.pexels.com/photos/33683957/pexels-photo-33683957.jpeg"
          alt="backgroundImage"
          className="w-full h-full object-cover"
        />
<Main />

        <nav className="nav  z-10 absolute top-0 left-0 w-full flex justify-between items-center  text-3xl bg-amber-900  text-white py-4 px-20">
          <h1 className="text-3xl font-bold p-6">Sushant</h1>
          <IoMenu className="text-3xl cursor-pointer" onClick={openMenu} />
        </nav>

        <div className= "navitems z-10 absolute top-0 right-[-520px] flex flex-col gap-5 h-full w-130 text-4xl font-serif bg-white/40 backdrop-blur-sm  py-30 px-10 ">
       
          <h1>Home</h1>
          <h1>About</h1>
          <h1>Services</h1>
          <h1>Contact</h1>
          <h1>Profile</h1>
   
   <div onClick={closeMenu}   className="  absolute top-5 right-10 p-2  cursor-pointer rounded-full text-2xl bg-white/40 backdrop-blur-sm text-black">
      <RxCross1  />
   </div>
        </div>
       
      </div>
    </>
  )
}

export default Nav
