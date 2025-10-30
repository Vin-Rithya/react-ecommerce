import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Footer() {
  return (
    <footer className=" lg:flex md:flex mt-10 p-5 text-white justify-between items-center px-8 lg:px-40 bg-[#171717]">
        
        <h2 className=" text-center capitalize font-bold">Copyright &copy; 2025 - masterIT store</h2>

         <ul className=" flex lg:flex-row md:flex-row gap-6 p-4 flex-col capitalize text-center">
                  <li>
                    <NavLink className=" hover:underline decoration-yellow-400 aria-[current=page]:text-yellow-600" to="/">
                      Home
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className=" hover:underline decoration-yellow-400 aria-[current=page]:text-yellow-600" to="/product">
                      Product
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className=" hover:underline decoration-yellow-400 aria-[current=page]:text-yellow-600" to="/contact">
                      Contact
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className=" hover:underline decoration-yellow-400 aria-[current=page]:text-yellow-600" to="/about">
                      About Us
                    </NavLink>
                  </li>
                </ul>

      </footer>
  )
}

export default Footer