"use client";
import Button from "@/components/button/Button";
import Container from "@/components/container/Container";
import Image from "next/image";
import React, { useContext, useState } from "react";
import LoginIcon from "./LoginIcon";
import apiRequest from "@/utils/apiRequest";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { ShopContext } from "@/context/ShopContext";

const inputWrapper = "flex flex-col gap-2";
const inputStyle = "border-b-2 outline-none focus-visible:border-b-black";
const errorStyle = "text-sm text-red-500";

type LoginErrors = string;
type LoginData = {
  email: string;
  password: string;
};
const Login = () => {
  const [errors, setErrors] = useState<LoginErrors>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const router = useRouter();
  const { setAuthUser, authUser } = useContext<any>(ShopContext);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("authuser is", authUser);
    if (!email || !password) {
      setErrors("One or more fields are empty");
      return;
    }

    setErrors("");

    // Explicitly casting e.target to HTMLFormElement
    const formElement = e.target as HTMLFormElement;
    const formData = new FormData(formElement);
    const loginData: LoginData = Object.fromEntries(formData) as LoginData;

    try {
      apiRequest.post("/api/users/login", loginData).then((res) => {
        if (res.data.success) {
          console.log("JSON ", res.data);
          localStorage.setItem("user", JSON.stringify(res.data));
          setAuthUser(res.data);
          toast.success(res.data.message);
          router.push("/");
        } else {
          toast.error(res.data.message);
        }
      });
    } catch (error) {
      console.error("Error logging in", error);
    }
  };

  return (
    <main className="bg-secondary-400">
      <section className="w-full min-h-screen py-[120px] flex items-center justify-center ">
        <Container>
          <div className="relative mx-auto rounded-2xl flex justify-center items-center z-10 shadow-2xl">
            <LoginIcon />
          </div>

          <div className="flex gap-5 px-5 py-10 rounded-2xl shadow-2xl bg-white">
            <div className=" flex-[2] hidden sm:flex justify-center items-center">
              <div className="relative w-[200px] h-[200px]">
                <Image fill src="/assets/registerGraphic1.svg" alt="" />
              </div>
            </div>
            <div className=" flex-[3] ">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h1 className="text-2xl md:text-4xl font-bold text-center z-20 ">
                  Login <span className="text-accent-500">here</span>
                </h1>

                <div className={inputWrapper}>
                  <input
                    type="text"
                    name="email"
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className={inputStyle}
                  />
                  {errors && <p className={errorStyle}>{errors}</p>}
                </div>
                <div className={inputWrapper}>
                  <input
                    type="password"
                    name="password"
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your Password"
                    className={inputStyle}
                  />
                  {errors && <p className={errorStyle}>{errors}</p>}
                </div>

                <div>
                  {" "}
                  <Button type="accent" size="big" rounded>
                    Login
                  </Button>
                </div>
              </form>
            </div>
            <div className=" flex-[2] hidden md:flex justify-center items-center">
              <div className="relative w-[200px] h-[200px]">
                <Image fill src="/assets/registerGraphic2.svg" alt="" />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Login;
