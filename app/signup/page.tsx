'use client'
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import * as z from "zod"

const signUpScheme = z.object({
    firstName: z.string().min(2, "Name is too short"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email('Invalid Email Address'),
    phone: z.string().min(10, "Invalid phone number"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Password don't Match",
    path: ['confirmPassword']
})

type signupValues = z.infer<typeof signUpScheme>

function SignUp() {
    const router = useRouter()
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(signUpScheme)
        // No default values given 
    })

    const onSubmit = async (data: signupValues) => {
        const res = await fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        })
        const result = await res.json()
        if (!res.ok) {
            // show error msg 
            alert(result.error || 'something went wrong')
        }
        else {
            router.push(`/verify-email?email=${data.email}`)
        }
    }
    return (
        <section className="flex justify-center items-center h-screen w-screen ">
            <div className="flex h-[90%] w-[90%]">

                <div className="w-1/2 h-full relative">
                    <Image src={'https://images.unsplash.com/photo-1564485377539-4af72d1f6a2f?w=1080&auto=format&fit=max&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bW9kZWx8ZW58MHx8MHx8fDA%3D'} alt="Sign In Image" fill className="h-full w-full object-cover object-top" />
                </div>

                <div className="w-1/2 h-full border flex justify-center items-center">
                    <div className="h-[80%] w-[80%] space-y-8 ">
                        <h3 className="font-serif text-3xl text-custom2">NexusMart</h3>
                        <div className="space-y-5">
                            <h4 className="font-serif text-xl ">Create Account</h4>
                            <div className="flex justify-between flex-wrap">
                                <Button className="border px-12 border-blue-400 text-custom2 rounded-md" variant={"outline"} ><Image className="object-contain h-full w-full" src={'/icon/google.png'} height={50} width={50} alt="Google"></Image> Sign up with Google</Button>
                                <Button className="border px-12 border-blue-400 text-custom2 rounded-md" variant={"outline"} ><Image className="object-contain h-full w-full" src={'/icon/email.png'} height={50} width={50} alt="Email"></Image> Sign up with Email</Button>
                            </div>
                        </div>
                        <h3 className="text-custom3 text-center text-2xl font-bold xl tracking-wider">- OR -</h3>
                        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-x-3 gap-y-5">
                            {/* show errors  */}
                            {/* layout fix  */}
                            <Field>
                                <Input {...register('firstName')} className="border-t-0 border-l-0 border-r-0 rounded-none border-b-2 border-b-custom3 shadow-none focus-visible:ring-0 focus-visible:border-black" placeholder="First Name"></Input>
                                <FieldError>{errors.firstName?.message}</FieldError>
                            </Field>
                            <Field>
                                <Input {...register('lastName')} className="border-t-0 border-l-0 border-r-0 rounded-none border-b-2 border-b-custom3 shadow-none focus-visible:ring-0 focus-visible:border-black" placeholder="Last Name"></Input>
                                <FieldError>{errors.lastName?.message}</FieldError>
                            </Field>
                            <Field>
                                <Input {...register('email')} className="border-t-0 border-l-0 border-r-0 rounded-none border-b-2 border-b-custom3 shadow-none focus-visible:ring-0 focus-visible:border-black" placeholder="Email Address"></Input>
                                <FieldError>{errors.email?.message}</FieldError>
                            </Field>
                            <Field>
                                <Input {...register('phone')} className="border-t-0 border-l-0 border-r-0 rounded-none border-b-2 border-b-custom3 shadow-none focus-visible:ring-0 focus-visible:border-black" placeholder="Phone Number"></Input>
                                <FieldError>{errors.phone?.message}</FieldError>
                            </Field>
                            <Field>
                                <Input {...register('password')} type="password" className="border-t-0 border-l-0 border-r-0 rounded-none border-b-2 border-b-custom3 shadow-none focus-visible:ring-0 focus-visible:border-black" placeholder="Password"></Input>
                                <FieldError>{errors.password?.message}</FieldError>
                            </Field>
                            <Field>
                                <Input {...register('confirmPassword')} type="password" className="border-t-0 border-l-0 border-r-0 rounded-none border-b-2 border-b-custom3 shadow-none focus-visible:ring-0 focus-visible:border-black" placeholder="Confirm Password"></Input>
                                <FieldError>{errors.confirmPassword?.message}</FieldError>
                            </Field>
                            <div className="col-span-2 flex flex-col gap-3 my-5">
                                <Button disabled={isSubmitting} type="submit" className="mx-6">Create Account</Button>
                                <p className="font-bold text-custom2 text-center mx-6 text-sm">Already have an account? <Link href={'/signin'} className="text-blue-400">Login</Link></p>
                            </div>
                        </form>
                    </div>
                </div>

            </div>

        </section>
    );
}

export default SignUp;