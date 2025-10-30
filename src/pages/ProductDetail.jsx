import { data, Link, useParams } from "react-router-dom";
import useGetOneProduct from "../hook/useGetOneProduct";

function ProductDetail() {
  const route = useParams();
  const {data, isLoading} = useGetOneProduct(route.id)
  return (
    <>
      {isLoading ? (
        <div className="my-20 mx-auto border border-gray-300 h-10 w-10 animate-spin rounded-full border-4 border-t-gray-600"></div>
      ) : (
        <div>
          <div className="bg-gray-100 py-1 lg:px-40 px-10 flex flex-row text-[14px] items-center gap-1">
            <Link to="/">Home</Link>
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </span>
            <Link to="/product">Product</Link>
            <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </span>
            <Link to="/pagees/Product/6" className="font-bold capitalize">
              {data.title}
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:px-40 md:px-10 py-10 gap-10">
            <div className="border border-gray-100">
              <img src={data.image} alt="" />
            </div>
            <div className="md:text-left text-center">
              <h5 className=" uppercase font-bold">{data.category}</h5>
              <h1 className="text-[30px] capitalize ">
                {data.title} <br />
                <span className="text-yellow-500">$ {data.price}</span>
              </h1>

              <div className="flex flex-row gap-5 mt-5 mb-5 md:px-0 px-10">
                <div className=" w-30 p-1 items-center border border-gray-200 flex flex-row justify-around">
                  <button className="">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14"
                      />
                    </svg>
                  </button>
                  <label>1</label>
                  <button>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4.5v15m7.5-7.5h-15"
                      />
                    </svg>
                  </button>
                </div>
                <button className=" hover:bg-blue-800 w-30 bg-gray-900 text-white rounded-[5px]">
                  Add to cart
                </button>
                <button className=" hover:bg-yellow-500 w-30 bg-yellow-700 text-white rounded-[5px]">
                  Buy now
                </button>
              </div>

              <hr className="border border-gray-200" />
              <p className=" md:px-0 px-5 mt-5 text-justify ">
                {data.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductDetail;
