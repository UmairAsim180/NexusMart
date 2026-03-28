import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from "@/components/ui/progress"
import Product from '@/models/Product'
import Image from 'next/image'
import connectDB from '@/lib/db'
import Navbar from '@/components/layout/Navbar'
import { StarIcon } from 'lucide-react'
import { IProduct } from '@/types'
import Features from '@/components/home/Features'
import ImgCarousel from '@/components/home/ImgCarousel'
import Footer from '@/components/layout/Footer'
import Deals from '@/components/home/Deals'
import ProductForm from '@/components/product/ProductForm'


const ProductPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    // const { addToCart } = useCartStore()

    await connectDB();
    const product = await Product.findById(id).lean() as IProduct | null;
    if (!product) return <div className="p-20 text-center">Product not found.</div>;

    return (
        <>
            <Navbar />
            <section className='w-[85%] lg:w-2/3 mx-auto flex flex-col md:flex-row gap-12 py-16'>
                {/* Left: Product Images */}
                <div className='w-full md:w-[50%] flex gap-4'>
                    {/* Thumbnail Column */}
                    <div className='hidden lg:flex flex-col gap-3 w-20'>
                        {product.images.map((img, i) => (
                            <div key={i} className='aspect-square border cursor-pointer hover:border-black'>
                                <Image src={img} alt="thumb" width={80} height={80} className='object-cover' />
                            </div>
                        ))}
                    </div>
                    {/* Main Image */}
                    <div className='flex-1 relative aspect-4/5 bg-gray-50'>
                        <Image src={product.images[0]} alt={product.name} fill className='object-cover' />
                    </div>
                </div>

                {/* Right: Product Details */}
                <div className='flex-1 space-y-6'>
                    <div>
                        <p className='text-gray-400 uppercase tracking-widest text-sm'>NexusMart</p>
                        <h1 className='text-4xl font-serif font-bold mt-1'>{product.name}</h1>

                        <div className='flex items-center gap-4 mt-3'>
                            <div className='flex text-yellow-500'>
                                {[...Array(5)].map((_, i) => <StarIcon key={i} fill="currentColor" size={16} stroke='none' />)}
                            </div>

                            <span className='text-gray-400 text-sm'>(3 reviews)</span>
                        </div>
                    </div>

                    <div className='flex items-center gap-4'>
                        <h2 className='text-3xl font-semibold'>${product.price}.00</h2>
                        <span className='text-gray-400 line-through'>$59.00</span>
                        <Badge variant="destructive" className='rounded-sm'>SAVE 33%</Badge>
                    </div>

                    {/* Stock Urgency */}
                    <div className='space-y-2'>
                        <p className='text-sm font-medium'>Only <span className='text-red-500 font-bold'>{product.stock}</span> items left in stock!</p>
                        <Progress value={30} className="h-1 bg-gray-100" />
                    </div>

                    <ProductForm product={product} />
                </div>
            </section>
            <Features />
            <Deals />
            <Footer />
        </>
    );
}
export default ProductPage