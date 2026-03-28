'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import { useRouter, useSearchParams } from 'next/navigation'

const verifyEmail = () => {
  const [value, setValue] = useState("")
  const searchParams = useSearchParams()
  const router = useRouter()
  const email = searchParams.get('email')

  useEffect(() => {
    if(!email){
      router.push('/signup')
    }
  }, [email])
  

  const handleSubmit = async (e:React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/verify',{
      method: 'POST',
      headers:{
        'Content-Type': 'application/json',
      },
      body:JSON.stringify({
        email,
        otp: value,
      })
    })
    const result = await res.json()
    if (!res.ok) {
      alert(result.error)
    }
    else
      router.push('/signin')
  }
  if(!email) return null
  return (
    <section className="flex justify-center items-center h-screen w-screen ">
      <div className="flex h-[90%] w-[90%]">
        <div className="w-1/2 h-full relative">
          <Image src={'https://images.unsplash.com/photo-1541823709867-1b206113eafd?w=1080&auto=format&fit=max&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQyfHxtb2RlbHxlbnwwfHwwfHx8MA%3D%3D'} alt="Sign In Image" fill className="h-full w-full object-cover object-top" />
        </div>

        <div className="w-1/2 h-full border flex justify-center items-center">

          <div className="h-[80%] w-[80%]">
            <h3 className="font-serif text-3xl text-custom2">NexusMart</h3>
            <form onSubmit={handleSubmit} className="h-full flex flex-col justify-center gap-y-8">
              <Field>
                <h4 className='font-serif text-xl'>Enter OTP</h4>
                <p className='text-muted-foreground'>Sent to {email}</p>
                <FieldLabel>OTP</FieldLabel>
                <div className='w-full flex flex-col items-center gap-6'>
                  <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS} value={value} onChange={(value) => setValue(value)} >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>

              </Field>


              <Button type="submit" className="mx-6" disabled={value.length < 6}>Verify Email</Button>
              <p className="font-semibold text-custom2 text-right mx-6 text-sm">Didn't recieve Confirmation Code? <span className='text-blue-400'>Resend Now</span></p>
            </form>
          </div>

        </div>

      </div>
    </section>
  )
}

export default verifyEmail