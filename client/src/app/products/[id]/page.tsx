"use client";
import Container from "@/components/container/Container";
import React, { useContext, useEffect, useState } from "react";
import TopButtons from "../components/topButtons/TopButtons";
import ProductInfo from "../components/productInfo/ProductInfo";
import Image from "next/image";
import { ShopContext } from "@/context/ShopContext";
import { useParams } from "next/navigation";

const ProductDetails = () => {
  const [selected, setSelected] = useState<any>({});
  const { products } = useContext(ShopContext);
  const { id } = useParams();
  console.log("params is ", id);
  const selectedProduct = () => {
    const productItem:any = products.find((product) => product.id === Number(id));
    setSelected(productItem);
  };
  useEffect(() => {
    selectedProduct();
  }, []);

  return (
    <section className="w-full min-h-screen pt-28 pb-32 bg-secondary-200">
      <Container>
        <TopButtons />
        <div className="flex flex-col md:flex-row gap-10 pb-10">
          <div className="w-full md:w-auto h-[300px] md:h-auto md:flex-1 md:flex justify-center  ">
            <div className=" md:w-[80%] h-full  relative">
              <Image
                fill
                src={selected?.img}
                alt="product image"
                className="object-contain"
              />
            </div>
          </div>

          <ProductInfo selected={selected} />
        </div>
      </Container>
    </section>
  );
};

export default ProductDetails;
