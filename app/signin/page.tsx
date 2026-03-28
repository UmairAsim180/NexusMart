'use client'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useForm } from "react-hook-form"
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Field, FieldError } from "@/components/ui/field";

const loginSchema = z.object({
    email: z.string()
        .min(1, "Email is required")
        .email("Invalid email address"),
    password: z.string()
        .min(8, "Password must be at least 8 characters"),
});
type LoginFormValues = z.infer<typeof loginSchema>;

function SignIn() {
    const router = useRouter()
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        }
    })

    const onSubmit = async (data: LoginFormValues) => {
        // This connects your UI to the Backend Auth Route we built!
        const res = await signIn("credentials", {
            email: data.email,
            password: data.password,
            redirect: false,
        });

        if (res?.error) {
            alert("Invalid credentials");
        } else {
            router.push("/");
        }
    };

    return (
        <section className="flex justify-center items-center h-screen w-screen ">
            <div className="flex h-[90%] w-[90%]">
                <div className="w-1/2 h-full relative">
                    <Image src={'https://images.unsplash.com/photo-1541823709867-1b206113eafd?w=1080&auto=format&fit=max&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQyfHxtb2RlbHxlbnwwfHwwfHx8MA%3D%3D'} alt="Sign In Image" fill className="h-full w-full object-cover object-top" />
                </div>

                <div className="w-1/2 h-full border flex justify-center items-center">
                    <div className="h-[80%] w-[80%] space-y-8 ">
                        <h3 className="font-serif text-3xl text-custom2">NexusMart</h3>
                        <div className="space-y-5">
                            <h4 className="font-serif text-xl ">Sign in to NexusMart</h4>
                            <div className=" flex justify-between flex-wrap gap-y-2 ">
                                <Button className="border md:px-12 border-blue-400 text-custom2 rounded-md " variant={"outline"} ><Image className="object-contain h-full w-full" src={'/icon/google.png'} height={50} width={50} alt="Google"></Image> Sign up with Google</Button>
                                <Button className="border md:px-12 border-blue-400 text-custom2 rounded-md" variant={"outline"} ><Image className="object-contain h-full w-full" src={'/icon/email.png'} height={50} width={50} alt="Email"></Image> Sign up with Email</Button>
                            </div>
                        </div>
                        <h3 className="text-custom3 text-center text-2xl font-bold xl tracking-wider">- OR -</h3>
                        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-y-5">
                            <Field>
                                <Input {...register('email')} className={`border-t-0 border-l-0 border-r-0 rounded-none border-b-2 border-b-custom3 shadow-none focus-visible:ring-0 focus-visible:border-bla`} placeholder="Email"></Input>
                                <FieldError>{errors.email?.message}</FieldError>
                            </Field>
                            <Field>
                                <Input {...register("password")} className={`border-t-0 border-l-0 border-r-0 rounded-none border-b-2 border-b-custom3 shadow-none focus-visible:ring-0 focus-visible:border-black `} placeholder="Password"></Input>
                                <FieldError>{errors.password?.message}</FieldError>
                            </Field>

                            <Button disabled={isSubmitting} type="submit" className="mx-6">Sign In</Button>
                            {/* move to /signup  */}
                            <Button type="button" onClick={() => router.push('/signup')}
                              className="text-blue-400 border border-blue-400 mx-6" variant={"outline"}>Register Now</Button>
                            <p className="font-bold text-blue-400 text-right mx-6 text-sm">Forgot Password?</p>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default SignIn;