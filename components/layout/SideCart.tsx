'use client'
import React, { useEffect } from 'react'
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from '../ui/sheet'
import { Button } from '../ui/button'
import { Minus, Plus, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/store/useCartStore'
import { Checkbox } from '../ui/checkbox'

const SideCart = () => {
    const { cart, changeSelect, removeFromCart, clearCart, removeOneFromCart, addToCart } = useCartStore()
    // NOTE : NOT USING ALL FUNCTIONS 
    useEffect(() => {
        console.log(cart)
    }, [])

    const subTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    return (
        <Sheet>
            <SheetTrigger asChild>
                <div className='cursor-pointer relative'>
                    <ShoppingBag />
                    <span className='absolute -top-1 -right-1 bg-black text-white rounded-full size-4 flex justify-center items-center text-xs'>{cart.length}</span>
                </div>
            </SheetTrigger>
            <SheetContent className='flex flex-col'>
                <SheetHeader>
                    <h2 className='font-serif text-2xl'>Shopping Cart</h2>
                </SheetHeader>
                <div className='flex-1 overflow-y-auto'>
                    {cart.map((item, index) => {
                        return (
                            <div key={index} className='flex p-2 items-center gap-2'>
                                <Checkbox  checked={item.selected} onCheckedChange={(e: boolean) => changeSelect(item._id, item.selectedSize, item.selectedColor, e)} />
                                <div className='relative aspect-4/5 h-32'>
                                    <Image src={item.images[0]} alt={item.name} fill className='object-cover h-full w-full' />
                                </div>
                                <div className='p-2'>
                                    <h3 className='font-serif '>{item.name}</h3>
                                    <p className='text-custom3'>Color: {item.selectedColor}</p>
                                    <p className='font-semibold'>${item.price.toFixed(2)}</p>
                                    <div className='flex bg-gray-100 justify-between gap-5 p-1 w-fit mt-2'>
                                        <Plus onClick={() => { addToCart(item) }} className='cursor-pointer ' />{item.quantity}<Minus onClick={() => { removeOneFromCart(item) }} className='cursor-pointer ' />
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
                <div className='border-t flex flex-col gap-y-2 p-2'>
                    <div className='flex justify-between'>
                        <span className='font-serif font-semibold'>Sub Total</span>
                        <span className='font-semibold'>${subTotal.toFixed(2)}</span>
                    </div>
                    <Link href={'/checkout'} className='w-full'>
                        <Button className='w-full bg-black text-white hover:bg-gray-800 rounded-none uppercase tracking-widest'>Checkout</Button>
                    </Link>
                    <Link href={'/cart'} className='mx-auto font-semibold underline font-serif text-sm'>View Cart</Link>
                </div>

            </SheetContent>
        </Sheet>
    )
}

export default SideCart