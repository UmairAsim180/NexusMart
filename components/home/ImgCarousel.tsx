'use client'
import { ArrowLeft, ArrowRight } from 'lucide-react';
import React, { useState } from 'react'
import { Button } from '../ui/button';

// 1. Define interface outside for cleaner code
interface ProductImage {
    img: string;
    discount: number;
}

const ImgCarousel: React.FC = () => {
    const images: ProductImage[] = [
        { img: "/img/model1.png", discount: 30 },
        { img: "/img/model1.png", discount: 30 },
        { img: "/img/model1.png", discount: 30 },
        { img: "/img/model1.png", discount: 30 }
    ];

    const [active, setActive] = useState<number>(0);
    const count: number = images.length;

    // Use the modulo operator (%) for cleaner circular logic
    const handleNext = (): void => {
        setActive((prev) => (prev + 1) % count);
    };

    const handlePrev = (): void => {
        setActive((prev) => (prev - 1 + count) % count);
    };

    return (
        <section className="relative w-full h-full overflow-hidden flex flex-col items-baseline">
            {/* 2. The Slider Track */}
            <div className='flex transition-transform duration-700 ease-in-out' style={{ transform: `translateX(-${active * 45}%)` }} >
                {images.map((image: ProductImage, index: number) => {
                    const isActive = index === active;
                    return (
                        <div key={index} className={`shrink-0 transition-all duration-700 basis-[50%] md:basis-[45%] px-4 ${isActive ? "scale-100 opacity-100" : "scale-90"}`}  >
                            <div className="relative h-[500px] w-full rounded-sm overflow-hidden shadow-xl">
                                <img
                                    src={image.img}
                                    className="h-full w-full object-cover"
                                    alt={`Slide ${index}`}
                                />

                                {/* 3. Floating Badge - Only on active image */}
                                {isActive && (
                                    <div className="absolute bottom-8 left-8 bg-white p-6 shadow-2xl animate-in fade-in slide-in-from-bottom-4">
                                        <p className="text-[10px] text-gray-400 tracking-widest uppercase">0{index + 1} — Spring Sale</p>
                                        <h3 className="font-serif text-2xl font-bold">{image.discount}% OFF</h3>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* 4. Controls - Styled for Figma */}
            <div className='flex gap-4 mt-8 px-4'>
                <Button onClick={handlePrev} size={'icon-lg'} variant={'outline'} className='rounded-full'><ArrowLeft /></Button>
                <Button onClick={handleNext} size={'icon-lg'} variant={'outline'} className='rounded-full'><ArrowRight /></Button>
            </div>
        </section >
    );
}

export default ImgCarousel;