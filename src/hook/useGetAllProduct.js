import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";

function useGetAllProduct(){
    const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fectchData = async () => {
      try {
        const res = await axios.get(
          "https://fakestoreapi.com/products?limit=9"
        );
        setData(res.data);
        console.log(res.data);
      } catch (error) {
        console.log("Error ", error);
      } finally {
        setIsLoading(false);
      }
    };
    fectchData();
  }, []);

  return {
    data, isLoading
  }

}

export default useGetAllProduct