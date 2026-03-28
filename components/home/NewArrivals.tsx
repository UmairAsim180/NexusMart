import { Star } from "lucide-react";
import { Button } from "../ui/button";

function NewArrivals() {
    interface Product {
        id: number;
        name: string;
        brand: string;
        price: number;
        rating: number;
        reviews: string;
        status: string;
        image: string;
    }
    const products: Product[] = [
        {
            "id": 1,
            "name": "Shiny Dress",
            "brand": "Al Karam",
            "price": 95.50,
            "rating": 4.8,
            "reviews": "4.1k",
            "status": "Almost Sold Out",
            "image": "/img/products/shiny-dress.png"
        },
        {
            "id": 2,
            "name": "Velvet Night Gown",
            "brand": "Sana Safinaz",
            "price": 120.00,
            "rating": 4.5,
            "reviews": "2.3k",
            "status": "New Arrival",
            "image": "/img/products/velvet-gown.png"
        },
        {
            "id": 3,
            "name": "Classic Denim Jacket",
            "brand": "Levi's",
            "price": 85.00,
            "rating": 4.9,
            "reviews": "5.6k",
            "status": "Best Seller",
            "image": "/img/products/denim-jacket.png"
        },
        {
            "id": 4,
            "name": "Summer Floral Midi",
            "brand": "Khaadi",
            "price": 75.00,
            "rating": 4.2,
            "reviews": "1.2k",
            "status": "Low Stock",
            "image": "/img/products/floral-midi.png"
        }
    ]
    const categories: string[] = ["Mens Fashion", "Women Fashion", "Men Accessories", "Women Accesories", "Discount Deals"]
    return (
        <div className="">
            <div className="flex justify-center items-center gap-5 py-12">
                {categories.map((category: string, index: number) => {
                    return (
                        <Button key={index} size={"lg"}>{category}</Button>
                    )
                })}
            </div>
            <div className="grid grid-cols-3 justify-items-center space-y-5">
                {products.map((product, index) => {
                    return (
                        <div key={index} className="p-4 shrink-0 h-[350px] w-[300px] border rounded-md flex flex-col justify-between">
                            <div className="object-cover h-1/2 overflow-hidden rounded-md">
                                <img src="/img/model1.png" alt="model" />
                            </div>
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-semibold text-lg text-custom2">Long Dress</h3>
                                    <p className="text-sm text-custom2/50">Al Karam</p>
                                </div>
                                <div className="flex">
                                    {Array.from({ length: 5 }, (_, i) => (<Star key={i} fill="#FCA120" stroke="none" />))}
                                </div>
                            </div>
                            <h4 className="text-custom2 text-sm font-semiboldbold">4.1k Reviews</h4>
                            <div className="flex justify-between items-center">
                                <h2 className="text-xl font-semibold text-custom2">$ 43.56</h2>
                                <span className="text-xs text-red-500">Almost Sold Out</span>
                            </div>
                        </div>
                    )
                })}
            </div>
            <Button size={"lg"} className="mx-auto block my-6">View More</Button>
        </div>
    );
}

export default NewArrivals;