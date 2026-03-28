'use client'
import React, { useState } from 'react'
import { Button } from '../ui/button'
import { IProduct } from '@/types'
import { useCartStore } from '@/store/useCartStore'

const ProductForm = ({ product }: { product: IProduct }) => {
    const { addToCart } = useCartStore()
    const [qty, setQty] = useState(1)
    const [selectedColor, setSelectedColor] = useState(product.colors[0])
    const [selectedSize, setSelectedSize] = useState(product.sizes[0])
    const handleAddCart = () => {
        addToCart({ ...product, quantity: qty, selectedColor, selectedSize })
    }
    return (
        <div>
            {/* Size Selector */}
            <div className='space-y-3'>
                <p className='font-medium'>Size: <span className='text-gray-500'>{selectedSize}</span></p>
                <div className='flex gap-2'>
                    {product.sizes.map(size => (
                        <Button onClick={() => setSelectedSize(size)} key={size} variant="outline" className={`size-10 p-0 border-gray-300 hover:border-black ${size === selectedSize ? 'border-black' : 'border-custom1'}`}>{size}</Button>
                    ))}
                </div>
            </div>

            {/* Color Selector */}
            <div className='space-y-3'>
                <p className='font-medium'>Color: <span className='text-gray-500'>{selectedColor}</span></p>
                <div className='flex gap-3'>
                    {product.colors.map((color, i) => (
                        <div onClick={() => setSelectedColor(color)} key={i} className={`size-8 rounded-full border-2 cursor-pointer ${color === selectedColor ? 'border-black' : 'border-custom1'}`} style={{ backgroundColor: color }} />
                    ))}
                </div>
            </div>

            {/* Add to Cart Section */}
            <div className='flex gap-4 pt-4'>
                <div className='flex items-center border border-gray-300 px-4 py-2 gap-6'>
                    <button onClick={() => setQty(Math.max(1, qty - 1))} className='text-xl cursor-pointer hover:text-custom2'>-</button>
                    <span className='font-bold'>{qty}</span>
                    <button onClick={() => setQty(qty + 1)} className='text-xl cursor-pointer hover:text-custom2'>+</button>
                </div>
                <Button onClick={handleAddCart} className='flex-1 h-auto py-4 bg-black text-white hover:bg-gray-800 rounded-none uppercase tracking-widest'>
                    Add to cart
                </Button>
            </div>
        </div>
    )
}

export default ProductForm