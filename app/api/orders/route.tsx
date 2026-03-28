import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/models/Product';
import Order from '@/models/Order';
import { render } from '@react-email/components'; // Fixed import
import OrderConfirmationEmail from '@/emails/OrderEmail'; // Match your file name
import { Resend } from 'resend';

// Initialize Resend with your API Key
const resend = new Resend(process.env.RESEND_API);

export async function POST(req: Request) {
  await connectDB();

  try {
    const body = await req.json();
    const { userID, email, firstName, lastName, address, city, postalCode, paymentMethod, items, totalAmount } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'No items in order' }, { status: 400 });
    }

    const orderId = `NM-${Date.now()}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

    // 1. Create the order in MongoDB
    const newOrder = await Order.create({
      orderId,
      userId: userID,
      customer: { email, firstName, lastName, address, city, postalCode },
      items,
      totalAmount,
      paymentMethod,
    });

    // 2. Update stock levels using atomic increment
    await Promise.all(items.map((item: any) =>
      Product.findByIdAndUpdate(item._id, {
        $inc: { stock: -item.quantity }
      })
    ));

    // 3. Render and Send Email
    try {
      const emailHtml = await render(
        <OrderConfirmationEmail
          orderId={orderId}
          customerName={firstName}
          items={items}
          totalAmount={totalAmount}
          shippingAddress={`${address}, ${city}, ${postalCode}`}
        />
      );

      await resend.emails.send({
        from: 'NexusMart <onboarding@resend.dev>', // Update this once you verify your domain
        to: email,
        subject: `Order Confirmed: ${orderId}`,
        html: emailHtml,
      });
    } catch (emailErr) {
      // We log email errors but don't stop the order success
      console.error("Email failed to send:", emailErr);
    }

    return NextResponse.json({
      message: 'Order placed successfully',
      order: newOrder
    }, { status: 201 });

  } catch (error: any) {
    console.error("Order Error:", error.message);
    return NextResponse.json({ error: "Failed to place order. Please try again." }, { status: 500 });
  }
}