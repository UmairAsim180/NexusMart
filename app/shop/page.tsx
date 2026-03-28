import Features from "@/components/home/Features";
import Follow from "@/components/home/Follow";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import { IProduct } from "@/types";
import { AlignJustify, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
// import { useEffect } from "react";
type ProductColor = {
    name: string;
    hex: string;
};
const sizes: string[] = ['S', 'M', 'L', 'XL']
const productColors: ProductColor[] = [
    { name: "Salmon", hex: "#FF7676" },
    { name: "Orange", hex: "#FF8A3D" },
    { name: "Yellow", hex: "#FFF176" },
    { name: "Light Green", hex: "#B2FF76" },
    { name: "Seafoam", hex: "#76FF9E" },
    { name: "Turquoise", hex: "#76FFD8" },
    { name: "Sky Blue", hex: "#76C4FF" },
    { name: "Cyan", hex: "#76F3FF" },
    { name: "Blue", hex: "#76A6FF" },
    { name: "Royal Blue", hex: "#767CFF" },
    { name: "Indigo", hex: "#8E76FF" },
    { name: "Purple", hex: "#AF76FF" },
    { name: "Pink", hex: "#FF76F3" },
    { name: "Coral", hex: "#FF7676" }
];

const prices = [
    { "id": "p1", "label": "$0-$50", "min": 0, "max": 50 },
    { "id": "p2", "label": "$50-$100", "min": 50, "max": 100 },
    { "id": "p3", "label": "$100-$150", "min": 100, "max": 150 },
    { "id": "p4", "label": "$150-$200", "min": 150, "max": 200 },
    { "id": "p5", "label": "$300-$400", "min": 300, "max": 400 }
]
const brands = ["Minimog", "Retrolie", "Brook", "Learts", "Vagabond", "Abby"]
const collections = ["All products", "Best sellers", "New arrivals", "Accessories"]
const tags = ["Fashion", "Hats", "Sandal", "Belt", "Bags", "Snacker", "Denim", "Minimog", "Vagabond", "Sunglasses", "Beachwear"]



async function shop() {
    await connectDB()
    const fetchProducts: IProduct[] = await Product.find({}).lean()
    console.log(fetchProducts)

    return (
        <>
            <Navbar />
            <section className="w-2/3 flex mx-auto ">

                <aside className="w-1/4 space-y-5 p-3 ">
                    <h2 className="font-serif text-xl">Filters</h2>
                    <div className="space-y-3">
                        <h3 className="font-serif font-semibold ">Size</h3>
                        <div className="grid grid-cols-3 space-y-2">
                            {sizes.map((size, i) => <Button className="text-custom3" key={i} size={"icon-sm"} variant={"outline"}>{size}</Button>)}
                        </div>
                    </div>
                    <div className="space-y-3">
                        <h3 className="font-serif font-semibold ">Colors</h3>
                        <div className="grid grid-cols-7 space-y-2">
                            {productColors.map((color, i) => <Button key={i} size={"icon-sm"} variant={"outline"} className={`rounded-full size-7`} style={{ backgroundColor: color.hex }}></Button>)}
                        </div>
                    </div>
                    <div className="space-y-3">
                        <h3 className="font-serif font-semibold ">Prices</h3>
                        <div className="flex flex-col text-custom3 font-semibold space-y-2 text-sm">
                            {prices.map((price, i) => <p key={i}>{price.label}</p>)}
                        </div>
                    </div>
                    <div className="space-y-3">
                        <h3 className="font-serif font-semibold ">Brands</h3>
                        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-custom3 font-semibold">
                            {brands.map((brand, i) => <p key={i}>{brand}</p>)}
                        </div>
                    </div>
                    <div className="space-y-3">
                        <h3 className="font-serif font-semibold ">Collections</h3>
                        <div className="flex flex-col text-custom3 font-semibold space-y-2 text-sm">
                            {collections.map((collection, i) => <p key={i}>{collection}</p>)}
                        </div>
                    </div>
                    <div className="space-y-3">
                        <h3 className="font-serif font-semibold ">Tags</h3>
                        <div className="flex flex-wrap gap-x-5 gap-y-2 text-custom3 font-semibold text-sm">
                            {tags.map((tag, i) => <span key={i}>{tag}</span>)}
                        </div>
                    </div>

                </aside>

                <div className="w-3/4  p-3">
                    <div className="flex justify-between">
                        <div className="flex gap-2 font-serif text-sm"><span>Best Selling</span><ChevronDown /></div>
                        <div className="space-x-1">
                            <Button size={"icon-sm"} variant={"secondary"}><AlignJustify /></Button>
                            <Button size={"icon-sm"} variant={"secondary"}><AlignJustify /></Button>
                            <Button size={"icon-sm"} variant={"secondary"}><AlignJustify /></Button>
                            <Button size={"icon-sm"} variant={"secondary"}><AlignJustify /></Button>
                            <Button size={"icon-sm"} variant={"secondary"}><AlignJustify /></Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-3">
                        {fetchProducts.map((item: IProduct) => {
                            return (
                                <Link key={item._id.toString()}  href={`/product/${item._id}`}>
                                    <div className="p-3 space-y-4">
                                        <div className="aspect-4/5 relative">
                                            <Image src={item.images[0]} className="object-cover h-full w-full" fill alt={item.name} />
                                        </div>
                                        <div>
                                            <h3 className="font-serif font-semibold leading-none">{item.name}</h3>
                                            <span className="font-semibold text-sm leading-none">${item.price}</span>
                                        </div>
                                        <div className="space-x-1">{item.colors.map((color: string, ci: number) => <Button key={ci} size={"icon-sm"} variant={"outline"} className={`rounded-full size-5`} style={{ backgroundColor: color }}></Button>)}</div>

                                    </div>
                                </Link>

                            )
                        })}
                    </div>
                </div>
            </section>
            <Features />
            <Follow />
            <Footer />
        </>
    );
}

export default shop;