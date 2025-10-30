import React from 'react'

function Footer() {
  return (
    <footer className=" lg:flex md:flex mt-10 p-5 text-white justify-between items-center px-8 lg:px-40 bg-[#171717]">
        
        <h2 className=" text-center capitalize font-bold">Copyright &copy; 2025 - masterIT store</h2>
        <ul className=" flex lg:flex-row md:flex-row gap-6 p-4 flex-col capitalize text-center">
          <li>
            <a className=" hover:underline decoration-yellow-400" href="">
              home
            </a>
          </li>
          <li>
            <a className=" hover:underline decoration-yellow-400" href="">
              contact us
            </a>
          </li>
          <li>
            <a className=" hover:underline decoration-yellow-400" href="">
              about us
            </a>
          </li>
          <li>
            <a className=" hover:underline decoration-yellow-400" href="">
              term and condition
            </a>
          </li>
        </ul>

      </footer>
  )
}

export default Footer