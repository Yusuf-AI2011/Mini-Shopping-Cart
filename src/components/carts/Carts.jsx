import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCarts } from "../../reducers/cartsReducer/cartsReducer";

const Carts = () => {
  const data = useSelector((state) => state?.carts)?.data;
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCarts());
  }, []);

  return (
    <div className="w-full h-full flex justify-center items-center p-[50px]">
      <table>
        <thead>
          <tr className="w-[150px]">
            <th>ID</th>
            <th>Price</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {data?.map(({ id, total, totalQuantity }) => (
            <tr key={id} className="border-t-2">
              <td className="w-[150px] p-0.5 ">{id}</td>
              <td className="w-[150px] p-0.5 ">{total}$</td>
              <td className="w-[150px] p-0.5 ">{totalQuantity} times</td>
              <td className="h-[80px] flex justify-center items-center flex-col gap-[5px]">
                <button className="w-[70px] border-2 rounded-[5px] bg-amber-500 text-white">
                  Edit
                </button>
                <button className="w-[70px] border-2 rounded-[5px] bg-red-600 text-white">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Carts;
