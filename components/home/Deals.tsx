import React from 'react'
import ImgCarousel from './ImgCarousel'
import { Button } from '../ui/button'
interface Time {
    day: number;
    hrs: number;
    min: number;
    sec: number;
}
const time: Time = { day: 0, hrs: 0, min: 0, sec: 0 }

const Deals = () => {
    return (
        <section className="w-2/3 px-2 mx-auto flex py-12">
            <div className="w-[40%] space-y-8 py-6">
                <h2 className="font-serif text-custom2 text-4xl font-semibold">Deals Of The Month</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, et.</p>
                <Button size={"lg"} className="my-2">Buy Now</Button>
                <h4 className="text-xl font-semibold text-custom2">Hurry, Before Its Too Late</h4>
                <div className="grid grid-cols-4 grid-rows-2 gap-5">
                    {/* add shadow  */}
                    <div className="size-14 border border-gray-400 shadow-[0px_5px_6px_1px_#00000063] rounded-md flex items-center justify-center font-mono">{time.day}</div>
                    <div className="size-14 border border-gray-400 shadow-[0px_5px_6px_1px_#00000063] rounded-md flex items-center justify-center font-mono">{time.hrs}</div>
                    <div className="size-14 border border-gray-400 shadow-[0px_5px_6px_1px_#00000063] rounded-md flex items-center justify-center font-mono">{time.min}</div>
                    <div className="size-14 border border-gray-400 shadow-[0px_5px_6px_1px_#00000063] rounded-md flex items-center justify-center font-mono">{time.sec}</div>
                    <span className="w-14 text-center">Days</span>
                    <span className="w-14 text-center">Hr</span>
                    <span className="w-14 text-center">Min</span>
                    <span className="w-14 text-center">Sec</span>
                </div>
            </div>
            <div className="w-[60%] relative">
                <ImgCarousel />
            </div>

        </section>
    )
}

export default Deals