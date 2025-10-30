import React from 'react'

function Contact() {
  return (
    <div className='flex flex-col m-auto w-[70%] lg:w-[40%] gap-10 mt-10 border border-gray-200 p-5'>
        <h1 className='font-bold capitalize text-3xl text-center'>contact us</h1>
        <form action="" className='flex flex-col gap-5'>
            <label htmlFor="">Name <span className='text-red-700'>*</span></label>
            <input className=' focus:outline-none focus:ring-black focus:ring-2 transition-all duration-300 ease-in-out -mt-5 border border-gray-200 p-2' type="text"  placeholder='Enter your name'/>
            <label htmlFor="">Phone <span className='text-red-700'>*</span></label>
            <input className=' focus:outline-none -mt-5 border border-gray-200 p-2 focus:ring-black focus:ring-2 transition-all duration-300 ease-in-out' type="text"  placeholder='Enter your phone number'/>
            <label htmlFor="">Message <span className='text-red-700'>*</span></label>
            <textarea className=' focus:outline-none -mt-5 border border-gray-200 p-2 focus:ring-black focus:ring-2 transition-all duration-300 ease-in-out' name="" id="" placeholder='Type your message here...'></textarea>
        </form>
        <div className='flex justify-end'>
            <button className=' bg-green-500 text-white w-30 uppercase mask-right p-2 rounded-[5px]'>submit</button>
        </div>
        
    </div>
  )
}

export default Contact