'use client'
import ImgCarousel from "@/components/home/ImgCarousel"
import Navbar from "@/components/layout/Navbar"
import NewArrivals from "@/components/home/NewArrivals"
import { Button } from "@/components/ui/button"
import { ArrowUp, ShoppingCart } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"
import React from "react"
import TestimonialCarousel from "@/components/home/ReviewSection"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/ui/field"
import Footer from "@/components/layout/Footer"
import Follow from "@/components/home/Follow"
import Features from "@/components/home/Features"
import Deals from "@/components/home/Deals"

const Home: React.FC = () => {
  
  return (
    <>
      <Navbar />
      <section className="hero w-2/3 px-2 mx-auto">

        <div className="grid grid-cols-3 grid-rows-4 gap-5 h-screen">
          <div className="row-span-4 bg-custom1 rounded-md relative"><img className="absolute bottom-4 left-1/2 -translate-x-1/2" src="/img/heroLImg.png" alt="Person Left" /></div>
          <div className="bg-custom1 rounded-md relative"><img className="absolute bottom-0 left-1/2 -translate-x-1/2" src="/img/heroMTImg.png" alt="Person 2" /></div>
          <div className="row-span-2 col-start-2 row-start-2 rounded-md flex flex-col items-center justify-center">
            <h1 className=" font-bold text-7xl uppercase text-custom2 leading-none">Ultimate </h1>
            <h1 className=" font-bold text-outline text-[144px] tracking-wider leading-[0.8] uppercase my-2">Sale</h1>
            <div className="space-y-3 mt-2">
              <p className="uppercase text-center font-semibold text-xl text-custom2">New Collection</p>
              <Button className="mx-auto block w-full py-3 h-max">Shop Now</Button>
            </div>
          </div>
          {/* backgroun image  */}
          <div style={{ backgroundImage: `url(/img/heroMBImg.png)` }} className="col-start-2 row-start-4 rounded-md bg bg-cover bg-no-repeat bg-top"></div>
          <div className="row-span-4 col-start-3 row-start-1 bg-custom1 rounded-md relative"><img className="absolute bottom-4 left-1/2 -translate-x-1/2" src="/img/heroRImg.png" alt="Person Right" /></div>
        </div>
        {/* All logo same size  */}
        <div className="flex justify-between py-12 ">
          <img className="w-36" src="/img/logo/chanel.png" alt="chanel" />
          <img className="w-36" src="/img/logo/ck.png" alt="ck" />
          <img className="w-36" src="/img/logo/denim.png" alt="denim" />
          <img className="w-36" src="/img/logo/lv.png" alt="lv" />
          <img className="w-36" src="/img/logo/prada.png" alt="Prada" />
        </div>
        <div className="buttons absolute right-10 bottom-10 flex gap-5">
          <Button size={"icon-lg"} className="rounded-md"><ShoppingCart /></Button>
          <Button size={"icon-lg"} className="rounded-full" variant={"outline"}><ArrowUp /></Button>
        </div>
      </section>

      <Deals/>
      <section className="min-h-screen py-12 w-2/3 mx-auto">
        <h2 className="text-center font-serif text-custom2 text-3xl">New Arrivals</h2>
        <p className="text-center w-200 text-custom2 mx-auto">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin </p>
        <NewArrivals />
      </section>
      <Features/>
      <Follow/>
      <section className="w-2/3 mx-auto py-12 space-y-8">
        <h2 className="text-center font-serif text-custom2 text-3xl">This is what our customer says</h2>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem explicabo ipsam repellat, facere nemo velit doloremque sed enim deserunt. Eligendi molestiae est sint aliquam atque? Officiis provident id aspernatur sed?</p>
        <TestimonialCarousel />
      </section>
      
      <Footer />
    </>
  )
}

export default Home