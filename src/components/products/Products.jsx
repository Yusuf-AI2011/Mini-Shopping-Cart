import React, { useEffect, useState, useSyncExternalStore } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  putProducts,
} from "../../reducers/productsReducer/productsReducer";
import ModalEdit from "../modalEdit/ModalEdit";

const Products = () => {
  const [clickEdit, setClickEdit] = useState({
    id: 0,
    click: false,
  });

  const data = useSelector((state) => state?.products)?.data;
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  return (
    <div className="w-full h-full flex justify-center items-center flex-col gap-[50px] p-[50px]">
      {clickEdit?.click ? <ModalEdit id={clickEdit.id} /> : null}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.map(({ id, title, price, thumbnail }) => (
            <tr key={id} className="border-t-2">
              <td>{id}</td>
              <td className="pl-4">{title}</td>
              <td className="pl-4">{price}$</td>
              <td className="pl-4">
                <img className="w-[80px] h-[80px]" src={thumbnail} alt="" />
              </td>
              <td className="h-[80px] flex justify-center items-center flex-col gap-[5px] pl-4">
                <button
                  className="w-[70px] border-2 rounded-[5px] bg-amber-500 text-white"
                  onClick={() => {
                    setClickEdit({
                      id: id,
                      click: !clickEdit.click,
                    });
                  }}
                >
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

export default Products;
