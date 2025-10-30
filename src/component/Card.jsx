import React from 'react'
import { Link } from 'react-router-dom'

function Card(props) {
  const {data} = props
  return (
        <Link to={`/product/${data.id}`} className='bg-white w-50 h-70 m-auto shadow-2xl rounded-[10px] flex flex-col justify-around overflow-hidden'>
          
            <img className=' w-20 m-auto hover:scale-120 transition-all duration-300 ease-in-out' src={data.image} alt="" />
            <div>
              <p className='font-bold'>{data.title}</p>
              <p className='font-bold text-yellow-400'>$ {data.price}.00</p>
            </div>
    
        </Link>
  )
}

export default Card