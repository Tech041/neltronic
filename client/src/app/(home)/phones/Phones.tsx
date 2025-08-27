"use client";
import Container from "@/components/container/Container";
import Product from "@/components/product/Product";
import React, { useContext, useEffect, useState } from "react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { IoIosArrowBack } from "react-icons/io";
import { MdOutlineNavigateNext } from "react-icons/md";
import { ShopContext } from "@/context/ShopContext";



const Phones = () => {
  const { products, setProducts } = useContext<any>(ShopContext);
  const [phone, setPhone] = useState([]);
  const filterPhones = () => {
    const filtered = products?.filter((item: any) => item.cat === "Phone");
    setPhone(filtered);
  };
  

  useEffect(() => {
    if (products?.length > 0) {
      filterPhones();
    }
  }, [products]);
  return (
    <section className="py-5">
      <Container>
        <div className="">
          <h2 className="text-3xl mb-2 capitalize">Phones</h2>
          <div className="relative">
            <Swiper
              // install Swiper modules
              modules={[Navigation, Pagination]}
              spaceBetween={20}
              slidesPerView={1}
              navigation={{
                nextEl: ".swiper-button-next-phone",
                prevEl: ".swiper-button-prev-phone",
              }}
              pagination={{
                el: ".swiper-pagination-phone",
                type: "bullets",
              }}
              breakpoints={{
                768: {
                  slidesPerView: 2,
                },

                1200: {
                  slidesPerView: 4,
                },
              }}
            >
              {phone.map((item, index) => (
                <SwiperSlide key={index}>
                  <Product item={item} />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="flex justify-center">
              <div className="swiper-pagination-phone"></div>
            </div>
            <div className=" absolute top-0 left-0 z-20 w-full h-full flex items-center justify-between ">
              <div className="swiper-button-prev-phone cursor-pointer ml-[-20px]">
                <IoIosArrowBack size={20} />
              </div>

              <div className="swiper-button-next-phone cursor-pointer mr-[-20px]">
                <MdOutlineNavigateNext size={25} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Phones;
