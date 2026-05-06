import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { putProducts } from "../../reducers/productsReducer/productsReducer";

const ModalEdit = ({ id }) => {
  const data = useSelector((state) => state.products)?.data[id - 1];

  console.log(data);
  

  const [editData, setEditData] = useState({
    id: id,
    title: data?.title,
    price: data?.price,
    thumbnail: data?.thumbnail,
  });

  const dispatch = useDispatch();

  function HandleChange(e) {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  }

  console.log(editData);

  return (
    <div>
      <form className=" border-2 p-[20px] rounded-2xl flex justify-center items-center flex-col gap-[10px] flex-wrap">
        <input
          name="title"
          onChange={HandleChange}
          value={editData.title}
          className="border-2 px-[10px] rounded-[5px]"
          placeholder="Name (title)"
          type="text"
        />
        <input
          name="price"
          onChange={HandleChange}
          value={editData.price}
          className="border-2 px-[10px] rounded-[5px]"
          placeholder="Price"
          type="number"
        />
        <input
          name="thumbnail"
          onChange={HandleChange}
          value={editData.thumbnail}
          className="border-2 px-[10px] rounded-[5px]"
          placeholder="Image (URL)"
          type="url"
        />
        <button
          onClick={(e) => {
            e.preventDefault();
            dispatch(putProducts(editData));
          }}
          className="border-2 px-[10px] rounded-[5px]"
        >
          Change
        </button>
      </form>
    </div>
  );
};

export default ModalEdit;
