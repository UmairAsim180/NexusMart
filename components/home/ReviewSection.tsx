'use client'
import * as React from "react"
import { Star } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  { 
    id: 1, 
    name: "James K.", 
    role: "Traveler", 
    quote: "You won't regret it. I would like to personally thank you for your outstanding product. Absolutely wonderful!", 
    image: "/img/testimonials/james.png" 
  },
  { 
    id: 2, 
    name: "Sarah M.", 
    role: "Fashion Blogger", 
    quote: "The quality of the 'Shiny Dress' exceeded my expectations. The fabric is premium and the fit is perfect for any evening event.", 
    image: "/img/testimonials/sarah.png" 
  },
  { 
    id: 3, 
    name: "Ahmed R.", 
    role: "Software Engineer", 
    quote: "Clean design and a very smooth shopping experience. The Peaky Blinders collection is a bold addition to my wardrobe.", 
    image: "/img/testimonials/ahmed.png" 
  },
  { 
    id: 4, 
    name: "Elena V.", 
    role: "Creative Director", 
    quote: "NexusMart is my go-to for unique pieces. The attention to detail in their customer service is as high as the quality of their clothes.", 
    image: "/img/testimonials/elena.png" 
  }
];

const TestimonialCarousel: React.FC = () => {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState<number>(0)

  React.useEffect(() => {
    if (!api) return
    setCurrent(api.selectedScrollSnap())
    api.on("select", () => setCurrent(api.selectedScrollSnap()))
  }, [api])

  return (
    <section className="py-20 overflow-hidden">
      <Carousel 
        setApi={setApi} 
        opts={{ align: "center", loop: true }} 
        className="w-full max-w-6xl mx-auto"
      >
        <CarouselContent className=" flex items-center h-[500px]">
          {testimonials.map((t, index) => {
            const isActive = index === current;
            return (
              <CarouselItem 
                key={t.id} 
                className="basis-[85%] md:basis-[60%] lg:basis-[50%] transition-all duration-500"
              >
                {/* The Overlapping Card Effect */}
                <div className={`bg-white p-8 md:p-12 shadow-xl rounded-sm flex flex-col md:flex-row gap-8 transition-all duration-500 ${
                  isActive ? "scale-100 z-20 opacity-100" : "scale-85 z-10 opacity-40 blur-[1px]"
                }`}>
                  {/* Avatar with Grey Offset Square */}
                  <div className="relative shrink-0 w-32 h-32 md:w-48 md:h-48">
                    <div className="absolute -bottom-4 -left-4 w-full h-full bg-[#E5E5E5] z-0" />
                    <img src={t.image} alt={t.name} className="relative z-10 w-full h-full object-cover" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center space-y-4">
                    <p className="text-gray-500 italic text-lg leading-relaxed">"{t.quote}"</p>
                    <div className="flex text-yellow-400 gap-1">
                      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <div className="pt-4 border-t border-gray-200">
                      <h3 className="text-2xl font-serif font-bold text-gray-800">{t.name}</h3>
                      <p className="text-gray-400 text-sm uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        {/* Navigation Buttons centered at the bottom */}
        <div className="flex justify-center gap-4 mt-12">
          <CarouselPrevious className="static translate-y-0 h-12 w-12 border-gray-200 shadow-sm" />
          <CarouselNext className="static translate-y-0 h-12 w-12 border-gray-200 shadow-sm" />
        </div>
      </Carousel>
    </section>
  )
}
export default TestimonialCarousel;