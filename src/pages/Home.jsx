import React, { useEffect, useState } from "react";
import Card from "../component/Card";
import axios from "axios"
function Home() {
  const [data, setData] = useState([])
  useEffect(() => {
    const fectchData = async () => {
        try {
          const res = await axios.get('https://fakestoreapi.com/products?limit=9')
          setData(res.data)
          console.log(res.data)
        } catch (error) {
          console.log('Error ', error)
        }       
    }
    fectchData()
  }, [])
  return (
    <>
      <div className="bg-[url('https://cdn.pixabay.com/photo/2022/11/09/10/52/woman-7580308_1280.png')] bg-no-repeat lg:bg-contain lg:bg-[550px] bg-top flex bg-amber-100 h-screen">
        <div className="flex flex-col gap-5 lg:p-40 px-10 py-10">
          <p className="text-[16px] font-bold capitalize">new collection</p>
          <h1 className="text-blue-500 lg:text-7xl text-3xl capitalize font-bold">
            luxury without <br />
            labels
          </h1>
          <p className=" text-[#171717] textShadow">
            Explore new in product and best sellers
          </p>
          <button className=" capitalize bg-[#171717] text-white rounded-[5px] py-3 px-8 w-[200px]">
            view collection
          </button>
        </div>
      </div>

      <div className=" capitalize text-center">
        <h1 className="font-bold text-4xl">best seller</h1>
        <p>explore the best seller products</p>

        <div className=" grid lg:grid-cols-3 md:grid-cols-2 gap-15 px-40 py-10">
          {
            data.map(item => (
                <Card key={item.id} data={item}></Card>
            ))
          }
        </div>

        <button className=" border py-2 px-10 rounded-[5px] capitalize font-bold">explore more</button>
      </div>

     

    </>
  );
}

export default Home;
