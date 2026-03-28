import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function POST(req: Request) {
    await connectDB();
    try {
        const { email, otp } = await req.json();
        const foundUser = await User.findOne({ email });
        
        if (!foundUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        if (foundUser.otp !== otp || Date.now() > foundUser.otpExpires) {
            return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 });
        }

        await User.updateOne(
            { email }, 
            { 
                $set: { 
                    isVerified: true, 
                    otp: null, 
                    otpExpires: null 
                } 
            }
        );

        return NextResponse.json({ message: 'Email verified successfully' }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}