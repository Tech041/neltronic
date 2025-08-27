"use client";
import React, { useState } from "react";
import Counter from "../../../../components/counter/Counter";
import Button from "@/components/button/Button";
const heading = "font-bold capitalize";
// const colorList = ["Blue", "Silver"];
const ProductInfo = ({ selected }: { selected: any }) => {
  const [itemQuantity, setItemQuantity] = useState(1);
  // const [colorValue, setColorValue] = useState(colorList[0]);
  return (
    <div className="flex-1 flex flex-col gap-2 ">
      <p className="">
        <span className={`${heading}`}>Product name:</span> {selected?.title}
      </p>
      <p className="">
        <span className={`${heading}`}>Brand:</span>
        {selected?.brand}
      </p>
      <p className="">
        <span className={`${heading}`}>Price:</span>${selected?.price}
      </p>
      <p className="">
        <span className={`${heading}`}>Category:</span> {selected?.cat}
      </p>
      <div className="">
        <h2 className={`${heading} `}>About this item</h2>
        <p className="">{selected?.desc}</p>
      </div>
      <div className="flex justify-center items-center gap-4 mt-10">
        <Counter
          itemQuantity={itemQuantity}
          setItemQuantity={setItemQuantity}
        />
        <Button type="primary" size="small">
          Add to cart
        </Button>
      </div>{" "}
    </div>
  );
};

export default ProductInfo;
