import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { Resend } from 'resend';

export async function POST(req: Request) {
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000)
    await connectDB();
    try {
        const { firstName, lastName, email, phone, password } = await req.json();
        const resend = new Resend(process.env.RESEND_API)
        if (!email || !password || password.length < 8) {
            return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 400 });
        }
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return NextResponse.json({ error: 'User Already Exist' }, { status: 400 });
        }


        // not adding phone yet 
        const hashedPassword = await bcrypt.hash(password, 12)
        const newUser = await User.create({
            fullName: `${firstName} ${lastName}`,
            email,
            password: hashedPassword,
            otp,
            otpExpires,
        })
        await resend.emails.send({
            from: 'NexusMart <onboarding@resend.dev>',
            to: email,
            template: {
                id: 'nexusmart-otp',
                variables: {
                    otpVar: otp,
                }
            }
        })

        return NextResponse.json({ message: "User created" }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}