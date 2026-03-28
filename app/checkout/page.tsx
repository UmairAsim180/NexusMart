'use client'
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCartStore } from '@/store/useCartStore'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

const Checkout = () => {
    const { data: session } = useSession()
    const router = useRouter()
    const { removeSelectedItems } = useCartStore()

    const checkoutSchema = z.object({
        email: z.string().email('Invalid Email Address'),
        firstName: z.string().min(2, 'Name is too short'),
        lastName: z.string().min(1, 'Last name is required'),
        address: z.string().min(5, 'Address is too short'),
        city: z.string().min(2, 'City is required'),
        postalCode: z.string().min(4, 'Invalid postal code'),
        paymentMethod: z.enum(['stripe', 'cod'])
    })
    type CheckoutValues = z.infer<typeof checkoutSchema>

    const { handleSubmit, register, formState: { errors, isSubmitting }, setValue } = useForm({
        resolver: zodResolver(checkoutSchema)
    })
    const { cart } = useCartStore()
    const selectedItems = cart.filter(item => item.selected);
    const subtotal = selectedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const handlesubmit = async (form: CheckoutValues) => {
        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...form,
                    userID: (session?.user as any)?.id,
                    items: selectedItems,
                    totalAmount: subtotal,
                }),
            })
            if (res.ok) {
                removeSelectedItems()
                router.push('/success')
            }
        }
        catch (error) {
            console.log(error)
        }

    }

    const onPaymentChange = (value: string) => {
        setValue('paymentMethod', value as 'stripe' | 'cod')
    }
    return (
        <>
            <Navbar />
            <section className='w-2/3 mx-auto'>
                <h1 className='text-center font-serif text-3xl my-4'>NexusMart Checkout</h1>
                <div className='grid grid-cols-2 min-h-[80vh]'>
                    <form onSubmit={handleSubmit(handlesubmit)} className='p-4 space-y-5'>
                        <Field>
                            <FieldLabel className='font-serif text-2xl text-custom2'>Contact</FieldLabel>
                            <Input {...register('email')} placeholder='Email Address' className='rounded-none py-6 px-4' />
                            <FieldError>{errors.email?.message}</FieldError>
                        </Field>
                        <Field>
                            <FieldLabel className='font-serif text-2xl text-custom2'>Delivery</FieldLabel>
                            <Field orientation={'horizontal'}>
                                <Field>
                                    <Input {...register('firstName')} placeholder='First Name' className='rounded-none py-6 px-4' />
                                    <FieldError>{errors.firstName?.message}</FieldError>
                                </Field>
                                <Field>
                                    <Input {...register('lastName')} placeholder='Last Name' className='rounded-none py-6 px-4' />
                                    <FieldError>{errors.lastName?.message}</FieldError>
                                </Field>
                            </Field>
                            <Input {...register('address')} placeholder='Address' className='rounded-none py-6 px-4' />
                            <Field orientation={'horizontal'}>
                                <Field>
                                    <Input {...register('city')} placeholder='City' className='rounded-none py-6 px-4' />
                                    <FieldError>{errors.city?.message}</FieldError>
                                </Field>
                                <Field>
                                    <Input {...register('postalCode')} placeholder='Postal Code' className='rounded-none py-6 px-4' />
                                    <FieldError>{errors.postalCode?.message}</FieldError>
                                </Field>
                            </Field>
                        </Field>
                        <Field>
                            <FieldLabel className='font-serif text-2xl text-custom2'>Payment</FieldLabel>
                            <Select onValueChange={onPaymentChange}>
                                <SelectTrigger className='rounded-none py-6 px-4'>
                                    <SelectValue placeholder='Select Payment Method' />
                                </SelectTrigger>
                                <SelectContent className='rounded-none'>
                                    <SelectItem className='rounded-none' value='stripe'>Credit Card</SelectItem>
                                    <SelectItem className='rounded-none' value='cod'>Cash on delivery</SelectItem>
                                </SelectContent>
                            </Select>
                            <FieldError>{errors.paymentMethod?.message}</FieldError>
                        </Field>
                        <Button className='w-full px-4 py-6' type='submit'>{isSubmitting ? 'Paying' : 'Pay now'}</Button>
                    </form>
                    <div className='p-8 bg-gray-50/50 border-l'>
                        <div className='space-y-6'>
                            {selectedItems.map((item) => (
                                <div key={item._id} className='flex items-center gap-4'>
                                    <div className='relative size-20 bg-white border'>
                                        <Image src={item.images[0]} alt={item.name} fill className='object-cover' />
                                        <span className='absolute -top-2 -right-2 bg-gray-500 text-white size-5 rounded-full text-[10px] flex items-center justify-center'>
                                            {item.quantity}
                                        </span>
                                    </div>
                                    <div className='flex-1'>
                                        <h3 className='font-medium text-sm'>{item.name}</h3>
                                        <p className='text-xs text-gray-400'>{item.selectedColor} / {item.selectedSize}</p>
                                    </div>
                                    <p className='font-medium'>${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}

                            <div className='border-t pt-6 space-y-2'>
                                <div className='flex justify-between text-sm'>
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className='flex justify-between text-sm'>
                                    <span>Shipping</span>
                                    <span className='text-gray-400 italic'>Calculated at next step</span>
                                </div>
                                <div className='flex justify-between text-xl font-bold border-t pt-4'>
                                    <span>Total</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Checkout