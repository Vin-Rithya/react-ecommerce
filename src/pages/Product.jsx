import Card from "../component/Card";
import useGetAllProduct from "../hook/useGetAllProduct";

function Product() {
  const {data, isLoading} = useGetAllProduct()

  return (
    <div className="text-center mt-10">
      <h1 className=" uppercase font-bold text-3xl mb-10">all product</h1>

      {isLoading == true && (
        // <h1 className="text-4xl">Loading...</h1>
        
          <div className=" m-auto border border-gray-300 h-10 w-10 animate-spin rounded-full border-4 border-t-gray-600"></div>
        
      )}

      {isLoading == false && (
        <div className=" grid lg:grid-cols-3 md:grid-cols-2 gap-15 px-40 py-10">
          {data.map((item) => (
            <Card key={item.id} data={item}></Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default Product;
